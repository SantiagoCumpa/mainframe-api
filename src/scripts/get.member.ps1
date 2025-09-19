# Script PowerShell to get a member from Mainframe

# Params
param (
    [Parameter(Mandatory = $false, HelpMessage = "Username for FTP")]
    [string]$u = "",
    [Parameter(Mandatory = $false, HelpMessage = "Password for FTP")]
    [string]$p = "",
    [Parameter(Mandatory = $false, HelpMessage = "Host address of the server")]
    [string]$h = "",
    [Parameter(Mandatory = $false, HelpMessage = "Library for the member")]
    [string]$l = "",
    [Parameter(Mandatory = $false, HelpMessage = "Member name to download")]
    [string]$m = "",
    [Parameter(Mandatory = $false, HelpMessage = "File path to save the member")]
    [string]$o = "",
    [Parameter(Mandatory = $false, HelpMessage = "Show help")]
    [switch]$help
)

if (!$u -and !$p -and !$h -and !$l -and !$m -and !$o -and !$help) {
    Write-Output "No parameters provided. Use -help for usage information."
    exit 1
}

if ($help) {
    Write-Output "Usage: get.member.ps1 -m <member> -u <user> -p <password> -h <host> -l <library> -o <output>"
    Write-Output "Parameters:"
    Write-Output "  -m : Member name to download (required)"
    Write-Output "  -u : Username for FTP (required)"
    Write-Output "  -p : Password for FTP (required)"
    Write-Output "  -h : Host address of the server (required)"
    Write-Output "  -l : Library for the member (required)"
    Write-Output "  -o : File path to save the member (required)"
    Write-Output "  -h : Show this help message"
    exit 0
}

# Validate user and password
if ($u -eq "" -or $p -eq "") {
    Write-Output "Error: User and Password are required"
    exit 1
}

# Validate host
if ($h -eq "") {
    Write-Output "Error: Host is required"
    exit 1
}

# Validate library
if ($l -eq "") {
    Write-Output "Error: Library is required"
    exit 1
}

# Validate member
if ($m -eq "") {
    Write-Output "Error: Member is required"
    exit 1
}

# Set FTP credential and URL
$c = "$u`:$p"
$url = "ftp://$c@$h/'$l($m)';type=A"

# Set output file
if ($o -eq "") {
    $out = Join-Path $(Get-Location) "$m.txt"
} else {
    $out = Join-Path $o "$m.txt"
}

# Capture curl output and errors
curl.exe --max-time 60 --show-error --silent $url -o $out 2>&1
$exitCode = $LASTEXITCODE

$res = @{
    "success" = if ($exitCode -eq 0) { $true } else { $false }
    "type" = "SUCCESS"
    "message" = "<message>"
    "exitCode" = $exitCode
}

switch ($exitCode) {
    0 {
        $res.message = "Member downloaded successfully"
    }
    1 {
        $res.message = "Unsupported protocol. This build of curl has no support for this protocol."
    }
    3 {
        $res.message = "URL format error. The syntax was not correct."
    }
    5 {
        $res.message = "Couldn't resolve proxy. The given proxy host could not be resolved."
    }
    6 {
        $res.message = "Could not resolve host. The given remote host was not resolved."
    }
    7 {
        $res.message = "Failed to connect to host."
    }
    9 {
        $res.message = "Access denied. The server denied access to the resource."
    }
    28 {
        $res.message = "Operation timeout. The specified time-out period was reached according to the conditions."
    }
    67 {
        $res.message = "Login denied. The remote server did not accept the user name and password."
    }
    78 {
        $res.message = "Remote file not found."
    }
    default {
        $res.message = "An unknown error occurred. Exit code: $exitCode"
    }
}

if ($res.success -eq $false) {
    $res.type = "POWERSHELL_ERROR"
}

ConvertTo-Json $res
exit $exitCode
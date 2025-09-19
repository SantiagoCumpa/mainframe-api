# PowerShell Runner para Node.js

Este módulo proporciona una clase para ejecutar comandos y scripts de PowerShell desde Node.js de manera asíncrona.

## Características

- ✅ Ejecución asíncrona de comandos de PowerShell
- ✅ Soporte para PowerShell Core (pwsh) y Windows PowerShell
- ✅ Configuración de políticas de ejecución
- ✅ Timeout configurable para comandos
- ✅ Ejecución de archivos de script .ps1 con parámetros
- ✅ Manejo completo de errores
- ✅ Tipos TypeScript incluidos

## Instalación

```bash
npm install
# o
pnpm install
```

## Uso Básico

```typescript
import { PowerShellRunner } from './src/utils/powershell';

async function ejemplo() {
    const psRunner = new PowerShellRunner();
    
    // Ejecutar comando simple
    const result = await psRunner.runCommand('Get-Date');
    
    if (result.success) {
        console.log('Fecha actual:', result.stdout);
    } else {
        console.error('Error:', result.stderr);
    }
}
```

## API

### Constructor

```typescript
new PowerShellRunner(executionPolicy?: string)
```

- `executionPolicy`: Política de ejecución de PowerShell (por defecto: "Bypass")

### Métodos

#### `runCommand(command: string, timeout?: number): Promise<PowerShellResult>`

Ejecuta un comando de PowerShell.

- `command`: Comando de PowerShell a ejecutar
- `timeout`: Timeout en milisegundos (por defecto: 30000)

#### `runScriptFile(scriptPath: string, parameters?: Record<string, string>, timeout?: number): Promise<PowerShellResult>`

Ejecuta un archivo de script de PowerShell.

- `scriptPath`: Ruta al archivo .ps1
- `parameters`: Parámetros para el script
- `timeout`: Timeout en milisegundos (por defecto: 60000)

#### `runCommandQuick(command: string, timeout?: number): Promise<PowerShellResult>`

Ejecuta un comando simple de PowerShell usando exec (más rápido para comandos simples).

- `command`: Comando de PowerShell a ejecutar
- `timeout`: Timeout en milisegundos (por defecto: 10000)

### Tipo PowerShellResult

```typescript
interface PowerShellResult {
    stdout: string;      // Salida estándar
    stderr: string;      // Salida de error
    returncode: number;  // Código de retorno
    success: boolean;    // true si returncode === 0
    command: string;     // Comando ejecutado
}
```

## Ejemplos

### Comando Simple

```typescript
const psRunner = new PowerShellRunner();
const result = await psRunner.runCommand('Get-Process | Select-Object -First 5');
console.log(result.stdout);
```

### Ejecutar Script con Parámetros

```typescript
const psRunner = new PowerShellRunner();
const result = await psRunner.runScriptFile(
    './scripts/mi-script.ps1',
    { 
        'Name': 'Juan',
        'Age': '30',
        'Path': 'C:\\temp\\data' 
    }
);
```

### Manejo de Errores

```typescript
const psRunner = new PowerShellRunner();
const result = await psRunner.runCommand('Get-InvalidCommand');

if (!result.success) {
    console.error('Comando falló:', result.stderr);
    console.error('Código de retorno:', result.returncode);
}
```

### Comando con Timeout Personalizado

```typescript
const psRunner = new PowerShellRunner();
const result = await psRunner.runCommand(
    'Start-Sleep -Seconds 5; Get-Date',
    10000  // 10 segundos de timeout
);
```

## Ejecución de Ejemplos

Para ejecutar los ejemplos incluidos:

```bash
npx tsx src/utils/powershell-example.ts
```

## Políticas de Ejecución

Las políticas de ejecución más comunes son:

- `Bypass`: No hay restricciones, todos los scripts pueden ejecutarse
- `RemoteSigned`: Los scripts locales pueden ejecutarse sin firmar, los remotos deben estar firmados
- `Restricted`: No se pueden ejecutar scripts
- `Unrestricted`: Todos los scripts pueden ejecutarse (con advertencias)

## Requisitos

- Node.js 14 o superior
- Windows (PowerShell 5.1+ o PowerShell Core 7+)
- Permisos para ejecutar PowerShell en el sistema

## Notas

- El módulo detecta automáticamente si PowerShell Core (pwsh) está disponible y lo usa preferentemente
- Si PowerShell Core no está disponible, usa Windows PowerShell (powershell.exe)
- Todos los comandos se ejecutan de forma asíncrona sin bloquear el event loop de Node.js
- Los timeouts se manejan apropiadamente para evitar procesos colgados
# Términos y Condiciones

Proyecto limpio orientado a una página de Términos y Condiciones.

## Estructura activa

- [app](app) — rutas principales de Expo Router
- [src/screens/TermsAndConditions.tsx](src/screens/TermsAndConditions.tsx) — pantalla principal
- [src/data/termsContent.ts](src/data/termsContent.ts) — contenido legal de ejemplo
- [app/(tabs)/index.tsx](app/%28tabs%29/index.tsx) — pantalla que renderiza los términos

## Limpieza realizada

Se eliminaron archivos plantilla o no usados del proyecto base de Expo para dejar solo lo esencial.

## Integración con el proyecto "main" (registro)

Opciones de integración:

- Copiar los archivos `src/screens/TermsAndConditions.tsx` y `src/hooks/useTermsAccepted.ts` al repo `main` y luego importarlos localmente.
- O exportar/importar desde este paquete si lo publicáis o lo incluís como submódulo.

Pasos recomendados al copiar a `main`:

1. Instalar dependencias necesarias en el proyecto `main`:

```powershell
npm install @react-native-async-storage/async-storage --legacy-peer-deps
```

2. Copiar los archivos al `main` (por ejemplo a `src/terms/`).

3. En la pantalla de registro del `main`, comprobar la aceptación antes de permitir el registro:

```ts
import { isTermsAccepted } from '../terms/useTermsAccepted';

useEffect(() => {
	isTermsAccepted().then(setAccepted);
}, []);
```

4. Abrir la pantalla de términos desde el registro. Cuando el usuario pulse "Aceptar" en `TermsAndConditions`, el componente guarda la aceptación (en `AsyncStorage`). Al volver al `Register` el flujo debe volver a comprobar `isTermsAccepted()` y habilitar el botón de registro.

Ejemplo simple en `RegisterScreen`:

```tsx
import { useEffect, useState } from 'react';
import { isTermsAccepted } from '../terms/useTermsAccepted';
import { useRouter } from 'expo-router';

function RegisterScreen() {
	const [accepted, setAccepted] = useState(false);
	const router = useRouter();

	useEffect(() => {
		isTermsAccepted().then(setAccepted);
	}, []);

	return (
		<>
			<Button title="Leer términos" onPress={() => router.push('/terms')} />
			<Button title="Registrarme" disabled={!accepted} onPress={handleRegister} />
		</>
	);
}
```

Notas:
- `TermsAndConditions` ya persiste la aceptación en `AsyncStorage` y llama al `onAccept` si se lo pasas.
- Hemos añadido `src/index.ts` que exporta `TermsAndConditions` y los helpers `isTermsAccepted/setTermsAccepted/clearTermsAccepted` para facilitar la importación.
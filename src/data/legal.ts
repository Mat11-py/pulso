export const CONSENT_VERSION = '1.0-prototipo';

export const WELCOME = {
  title: 'Bienvenido/a a PULSO. Tu bienestar también importa.',
  subtitle:
    'Herramienta preventiva y voluntaria. No diagnostica ni reemplaza la atención profesional.',
};

export const CONSENT_SUMMARY = {
  title: 'Consentimiento informado',
  intro:
    'Antes del primer check-in, PULSO te informa cómo se usa la aplicación. Puedes leer la política completa y decidir de forma voluntaria.',
  points: [
    {
      title: 'Voluntariedad',
      body: 'Tú decides si participas. Puedes omitir el check-in y explorar las microactividades cuando quieras.',
    },
    {
      title: 'Finalidad',
      body: 'Orientar de forma preventiva según tu estado, necesidad y tiempo disponible, y facilitar el acceso a SANARTE y a recursos institucionales.',
    },
    {
      title: 'Tratamiento',
      body: 'Se registran respuestas de check-in, uso de actividades y participación anónima en Comunidad. Son datos sensibles. El prototipo los guarda solo en este dispositivo.',
    },
    {
      title: 'Privacidad',
      body: 'Tus respuestas individuales no se usan para productividad, sanciones ni evaluación de desempeño. La Comunidad no muestra tu nombre ni tu cargo.',
    },
    {
      title: 'Límites del sistema',
      body: 'PULSO no es historia clínica, no diagnostica burnout ni trastornos mentales, y no reemplaza atención profesional ni al programa SANARTE.',
    },
    {
      title: 'Canales institucionales',
      body: 'Si necesitas orientación, usa Apoyo y orientación. Los canales reales deben ser validados por el INSN.',
    },
  ],
};

export const PRIVACY_POLICY = `
Política de privacidad del prototipo PULSO

Esta política corresponde al prototipo de demostración. No sustituye la política institucional que el INSN apruebe antes del piloto.

1. Responsable del prototipo
Equipo AURA, en el marco de la Hackatón en Salud – INSN San Borja, Desafío 6.

2. Datos que se recogen
Correo institucional simulado, tipo de trabajador, área genérica, modalidad de jornada, respuestas del check-in, uso de microactividades, alias de Comunidad y publicaciones. No se solicita DNI, domicilio ni información familiar.

3. Finalidad
Personalizar recomendaciones preventivas, mostrar tu recorrido en Mi avance, permitir participación anónima y, en una etapa institucional, construir indicadores agregados. Este prototipo no envía datos a un servidor.

4. Base y consentimiento
El uso es voluntario. El consentimiento se registra antes del primer check-in.

5. Minimización
Solo se piden datos necesarios para contextualizar contenidos. El cargo no se muestra junto a publicaciones.

6. No vigilancia laboral
Las respuestas no deben utilizarse para productividad, sanciones, evaluación de desempeño ni decisiones laborales individuales.

7. Conservación
En este prototipo los datos permanecen en el almacenamiento local del navegador hasta que los elimines.

8. Derechos
Puedes consultar, actualizar o borrar tu información desde Perfil. En un despliegue institucional se aplicará la Ley N.° 29733 y el D.S. N.° 016-2024-JUS.

9. Seguridad
El prototipo no transmite datos. Un sistema institucional deberá usar HTTPS/TLS, control de acceso por roles y cifrado cuando corresponda.

10. Comunidad
El anonimato es frente a otros usuarios. Puede existir moderación institucional. No publiques datos de pacientes ni de terceros.
`;

export const TERMS = `
Términos y condiciones del prototipo PULSO

1. PULSO es una herramienta preventiva y voluntaria para el personal asistencial, administrativo y de soporte.

2. No diagnostica, no trata y no reemplaza atención profesional ni al programa SANARTE.

3. No constituye historia clínica electrónica.

4. El catálogo SANARTE usa únicamente información confirmada. Lo no validado se marca como pendiente.

5. El usuario se compromete a no publicar datos identificables de pacientes, familiares o trabajadores.

6. Las microactividades pueden detenerse si generan malestar.

7. El prototipo utiliza datos ficticios o locales de demostración.

8. La institución no utilizará la información individual como herramienta de vigilancia laboral.
`;

export const FAQ = [
  {
    q: '¿PULSO diagnostica burnout?',
    a: 'No. Identifica señales preventivas y ofrece orientación. No etiqueta ni diagnostica.',
  },
  {
    q: '¿Debo hacer el check-in para usar las actividades?',
    a: 'No. El check-in personaliza recomendaciones, pero puedes explorar todo el catálogo de Mi Pausa cuando quieras.',
  },
  {
    q: '¿SANARTE es lo mismo que Mi Pausa?',
    a: 'No. SANARTE es el programa institucional. Mi Pausa reúne microactividades digitales propias de PULSO.',
  },
  {
    q: '¿Quién ve mis respuestas?',
    a: 'En este prototipo, solo tú en este dispositivo. Un panel institucional futuro vería patrones agregados, no personas.',
  },
  {
    q: '¿La Comunidad es anónima?',
    a: 'Sí frente a otros usuarios. Se muestra un alias. Las publicaciones pueden ser moderadas para proteger la privacidad.',
  },
];

export const ABOUT = `PULSO es la propuesta del equipo AURA para el Desafío 6 “Sanarte: emociones que sanan” de la Hackatón en Salud del INSN San Borja. Su propósito es acercar el bienestar al personal, con baja fricción, de forma preventiva y conectada con SANARTE.

Circuito: detectar → orientar → intervenir → conectar → acompañar → seguir.`;

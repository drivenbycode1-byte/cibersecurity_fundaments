Capabilities son privilegios o capacidades que se le asigna un binario

getcap = nos permite listar capabilities del sistema

❯ setcap cap_setuid+ep /usr/bin/python3.14 = esta capability sirve para controlar el identificador

Al hacer esto ahora podemos ingresar como usuario normal al sistema a través de python3.14 y tener el identificador 0
con esto poemos subir privilegios de escalada:

>>> import os
>>> os.setuid(0)
>>> os.system("whoami")
root
0
>>> 

Al hacer un getcap no muestra el permiso de asignación que tienbe python como CAP_SETUID:
❯ getcap /usr/bin/python3.14
/usr/bin/python3.14 cap_setuid=ep

También importante saber que al hacer un:
❯ getcap -r / 2>/dev/null
Nos mostrará todas las rutas que tiene los CAP_SETUID
CAP = Capability

entonces con este comando, desde root, creé una uvlnerabilidad en Linux para que sea insegurto y entré, a través de un usuario normal al root del sistema a través de python3.14

sudo setcap -r /usr/bin/python3.14 = para eleiminar este privilegio
Con esto al hacer un getcap no aparecerá nada.

EN Linux cada usuario tiene un identificador que es el UID
Cuando se ejecuta un programa, Linux usa este identificador para saber que orpereaciones se pueden realizar

SUID = Set User ID es un permiso especial para que otros usuarios ejecuten x programa que vendría siendo la s en los permisos octales = -rwsr-xr-x

CAP_SETUID = esto sirve para darle capacidad especificas e individuales a, que son los  CAPABILITIES. Así, en lugar de conceder todas las facultades a un programa con la rws, le de damos algo específico.
Esto pasó con el setcap, le dimos a python un CAP_SETUID para que puediese actuar como root

¿Por qué esto importa en pentesting?
Porque un auditor de seguridad necesita comprender qué privilegios tienen realmente los programas.
Un archivo puede mostrar:
-rwxr-xr-x root root python3.14
Y parecer un ejecutable normal.
Pero podría tener capacidades adicionales que no aparecen en ls -l.
Eso es precisamente lo que acabas de descubrir: los permisos tradicionales no muestran toda la información de seguridad de un ejecutable.
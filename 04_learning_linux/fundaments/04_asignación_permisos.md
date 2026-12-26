Recordar que los primeros 3 caracteres son el usuario, los siguientes tres el grupo y el tecero son "otros" en referencia a los permisos.
U O G cada 3 caracteres (rwx)

* Migrar = Cambiar e usuario

la x significa capacidad de ejecutar y de atravesar el directorio también

chmod = change mod --> Con este comando podemos cambiar los privilegios del propietario, grupo y otros, ejemplo
--> chmod o+w carpeta => le estamos diciendo a la terminal que con el comando chmod le demos la capacidad w a otros en la carpeta prueba

el comando -r es un comando que significa recursivo, lo que hace es borrar carpetas y subcarpetas, por jemplo:
- supongamos que tenemos la carpeta exercicios y dentro tenemos 1.py, 2.py,y un carpeta otros etc, con rm -r borramos todos

IMPORTANTE: >rm -r borrar los archivos de una carpeta y después la carpeta, rmdir borra directorio vacío

MÄS IMPORTANTE >>>> usar rm borra defginitivamente, en linux no hay poapelera de reciclaje

lo mismos pasa si queremos elminar privilegios, sería, por ejemplo o-w

chgrp = para cambiar el grupo. Recordar que cada usuario tiene asignado un grupo con mismo nombre
 
useradd = crear un nuevo usuario, como por ejemplo, useradd diego pero el problema que que no tendrá shell ni directorio personal, la idea es crear todo eso de una. aEso lo asignoamos
con -s, entonces sería useradd diego -s /bin/bash (asignación de shell) y a nivel de directorio personal le damos un -d con el nombre de directorio. ENotnces tendríamos:
useradd diego -s /bin/bash -d /home/diego, al grepear vemos estamos

❯ cat /etc/passwd | grep diego
diego:x:1001:1001::/home/diego:/bin/bash --> identificador: 1001, grupo 1003, directorio home/diego y shell bash

IMPRTANTE > despuésd e crear ussuario, asignarle directorio y darle una shell, le damos un password con passwd

En este momento, al crearlo, el directorio  el propietario es root de grupo y de usuario:
drwxr-xr-x root       root       4.0 KB Thu Dec 24 13:56:35 2026  diego
pero al hacer chgrp hacemo que el grupo sea diego y no root:
❯ chgrp diego diego
❯ ls -l
drwxr-xr-x root       diego      4.0 KB Thu Dec 24 13:56:35 2026  diego

nos faltaría el propietario que sea diego a cargo de la carpeta diego:
chowm = asignación de propietario
❯ chown diego diego
❯ ls -l
drwxr-xr-x diego      diego      4.0 KB Thu Dec 24 13:56:35 2026  diego

O también matamos dos pájaros de un tiro con:
chown diego:diego diego

su = para seleccionar los usuarios del sistema su {usuario}

groupadd = creación de grupos
para añadir usuarios a los grupos lo hacemos=
usermod -aG alumnos diego
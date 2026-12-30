cuando comprometamos una máquina veremos en qué grupo está con el comando id
find = búsqueda recursivas a nivel de sistema para detectar archivos o directorios que esten asignados a x grupo o propietarios.

podemos buscar un nombre clave desde la raíz con, evitando los denied llevándolo los stderr a dev/null:
find / -name passwd 2>/dev/null

ahora, en vez de estar haciendo ls -l de cada ruta, usamos xargs para ver detalles y permisos de todas la rutas seleccionadas previas:
find / -name passwd 2>/dev/null | xargs ls -l

Si queremos ver archivos SUID hacemos:
find / -perm -4000 2>/dev/null 

SUID: recordar que los archivos SUID (Set Owner User ID) son archivos ejecutables en sistemas Linux/Unix que tienen un permiso especial que permite a cualquier usuario ejecutarlos con los privilegios del propietario del archivo (generalmente root), en lugar de los privilegios del usuario que los está ejecutando.
En términos sencillos: es un "permiso prestado" temporal para realizar una tarea administrativa específica sin darle al usuario control total del sistema.

dependiendo de saber que binarios podemos elevar privilegios podríamos otorgar comandos con esta one line

buscar archivos  y directorios cuyo grupo asignado sea, por ejemplo, mi usuario:
find / -group c1pherv0id  2>/dev/null

si quiero solo directorios:
find / -group c1pherv0id -type d 2>/dev/null
y archivos:
find / -group c1pherv0id -type f 2>/dev/null

d de directory y f de file

Podemos buscar archivos con permiso del root con capacidad de escritura:
find / -user root -writable 2>/dev/null
o ejecutables pero no binarios, son directorios también:
find / -user root -executable 2>/dev/null
podemos compactar el espectro para solo buscar archivos con:
find / -user root -executable -type f 2>/dev/null

podemos acotar más la bús, por ejemplo, si por ejmplo no recordamos bine  el arvhico pero sabes que era dex... y algo:
find / -name dex\* 2>/dev/null

podríamos también de cirle que sabemos ue la palabra algo con exdum pero no recuerdo como empeaba o  terminaba
find / -name \*exdum\* 2>/dev/null

o podríamos decirle que el archivo comenzaba por dex y era tipo .sh
find / -name dex\*.sh 2>/dev/null
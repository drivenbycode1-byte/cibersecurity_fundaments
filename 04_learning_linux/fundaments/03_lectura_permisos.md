touch = con este comando se crea un archivo vacío con diferentes extensiones, mientras que...
nano = es un editor de estos archivos
- echo "hola" > file.txt = Esto reemplaza la info contenida en el archivo
- echo "hola" >> file.txt = Esto agrega, no sobreescribe contenido
rm = remove
vi file.txt = vendría siendo como un nano pero más accesible. Para salir de ese editor presionamos Exc + Shift + : y escribimos wq (que es la + write y quit)

vamos  con los permisos, tenemos el ejemplo de la carpeta c1pherv0id y el archivo file.txt:
drwxrwxr-x c1pherv0id c1pherv0id 4.0 KB Thu Dec 17 04:03:22 2026 c1pherv0id
.rw-rw-r -- c1pherv0id c1pherv0id 42 B Mon Dec 21 07:39:58 2026 file.txt

d = cuando comienza con d es = directoy
. = no directorio

después tenemos los rwx, o podemos asumir que tenemos 9 caracteres que son ocupados por rdx:
rwx = read, write, executable
- = significa que no tiene el permiso para esa función.
tenemos entonces 3 pares, cada para correponde a x usuario:
ejemplo drwxr-xrw- :
- 1ero: rwx = propietario 
- 2do:  r-x = grupos
- 3ro:  rw- = otros

el propietario es el creador del archivo y es el primer nombre que aparece en ls -l c1pherv0id c1pherv0id
el segundo c1pherv0id c1pherv0id es el grupo
el que tiene más prioridad será siempre el primero, o sea el propietario
cat /etc/shadow = muestra encriptación de contrasena con el HASH
cat /etc/login.defs | grep "ENCRYPT_METHOD" = nos muestra el formato del HASH, en este caso es:
- ENCRYPT_METHOD YESCRYPT 
También tenemos el SHA512:

Característica	                   SHA-512 / sha512crypt	                    YESCRYPT
Tipo	                           Hash criptográfico / esquema de contraseñas	Algoritmo de hashing de contraseñas
Identificador en /etc/shadow	   $6$ para sha512crypt	                        $y$
Utiliza salt	                   sha512crypt sí	                            Sí
Resistencia a fuerza bruta	       Menor en almacenamiento de contraseñas	    Mayor, por su coste computacional y de memoria
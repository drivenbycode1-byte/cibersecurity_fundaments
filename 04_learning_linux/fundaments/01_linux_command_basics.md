whoami = usuario
id = ver a que grupo pertenezco en el sistema. Es importante ver en que grupo estamos ya que algunos puede presentar riesgo en escala de privilegios:
    - Sudo es critico por cabia el usuario actual por el usuarocon privilegios root
    - grupo docker
    - grupo lxd

Cuando hacemos pentesting, y vulneramos una máquina, después se debe rootear, o sea, elevear los privilegios
Una vez hecho sudo su y poner la contraseña no devemos volver a ponerla por un tiempo ya que se almacena una especie de token, pero no es que guarde la contraseña, un privilegio que queda almacenado temporalmente

cat = lista el contenido, o sea se ve en la pantalla
- /etc/group = es una archivo que nos muestra todos los grupos existentes

which = en que ruta absoluta se recibe el binario (lo que estamos asignándole, como directorio, archivo, etc)
echo = imprime el valor que le estamos dando
usar / al principio de escribir un ruta designa una ruta absoluta, que parte de la raíz del sistema.
sin el / es una ruta relativa, se parte de donde estoy para en ese momento
~ = representa la carpeta personal ==> /home/usuario
~/ = ese comando seguido con un nombre representa a;go sentro de esa carpeta que esta dentro del usuario
~/. = es un archivo oculto dentro de directorio usuario
| = ese comando s ellama pipe, cuando se usa se le dice pipear, sirve para indicar que quiero hace run segunda operatoria con la instrucción anterior = cat /ect/group | grep
grep = filtrar por palabra
-n = sirve par muchas cosas pero al usarlo con grep sirve para enumerar
command -v = en coso de que which no funciona al inyectar en una página weba usamos este comando para que nos diga la ruta absoluta
pwd = muestra la ruta absoluta en la que estoy parado ==> print working directory
ls = de list, muestra archivos y carpewtas
-l = hace un long format
cd = Change directorio
- lo que hace echo es imprimir una variable, pero si a que echo le damos $ le decimos que nos indique el valor de esa variable. Si ahcemos echo $PATH o echo $HOME le decimo a echio que no de los valores de HOME y PATH
echo $HOME = es una variable que contiene la ruta del directorio peorsonal del usuario, sirve para saber el usario personal de usuario
echo $PATH = es una variable que contiene una lista de directorios donde la shell busca los programas ejecutables cuando escribes un comando. Tu shell necesita encontrar el ejecutable de x programa. Entonces consulta los directorios indicados en PATH hasta encontrarlo.
- si solo hacemios cd retnoramos a el directorio personal de usurio. 
al hacer id encontramos el uid que es el identificador de usuario y el gid que es el identificador de grupo
echo $SHELL = muestra el tipo de shell que estoy utilizando
$ = expande un valor. y cuando está al principio de una línea nos marca que estamos usando una cuenta de usuario no root




conseguimos leer el archi readme y obtuvimos la contereseña para bandit1 y logramos conectarnos al usuuarios bandit1

> sshpass -p '6y2kwnwK6grgvwvpvLaa2T1cpFEKOhNR' ssh bandit1@bandit.labs.overthewire.org -p 2220

ahora debemos abirr un archivo llamado - que tiene la contraseña
para abrirlo usamos una ruta absoluta
bandit1@bandit:~$ cat /home/bandit1/-

o del directorio actual de trabajo:
bandit1@bandit:~$ cat ./-

o imprimiendo el directorio:
bandit1@bandit:~$ cat $(pwd)/-

podemos filtra la palabra con grep:
banditi@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | awk "{print $2}' FS=":"
- le decimos que grepeamos de forma recursiva (o sea nos va a mostrar todo) una palabra que contenga la w y filtre lo que no tiene con stderr.
- al ahcerlo encontramos que la última línea tiene el pass estonces le pedimos un tail -n 1 par wque nos imprima la última línea solamente en el output.
- finalmetne lo pipeamos otra vez y le pemidmos que nos haga una excepción en donde imprimiremos el segundo segmento en donde el delimitador será el :

otra manera es usar cut para quedarnos con el segundo argumento, usando el delimitador  -d ':'
bandit1@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | cut -d ':' -f 2

otra manera es aplicando sustituciónn  con tr para convertir : en espacio y nos quedamos con el segundo segmento:
banditi@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | tr ':' ' ' | awk "{print $2}'

tenemos una alternativa a lo anterior en el caso de tener muchos segmenotos, solo ppedimos el último envez de listar todo con números, usamos NF
banditi@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | tr ':' ' ' | awk 'NF{print $NF}

sacándole el jugo a esto podemos reversear con rev para usar la primera cadena y después reverseamos de nuevo:
bandit1@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | tr ':' ' '
> - CV1DtqXWVFXTvM2F@k09SHz0YwRINYA9
bandit1@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | tr ':' ' ' | rev
> 9AYNIRwY@zHS90k0F2MvTXFVWXqtD1VC -
bandit1@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | tr ':' ' ' | rev | awk "{print $1}'
> 9AYNIRwY@zHS90k@F2MvTXFVWXqtD1VC
bandit1@bandit:~$ grep -r "\w" 2>/dev/null | tail -n 1 | tr ':' ' ' | rev | awk "{print $1}' | rev
> CV1DtqXWVFXTvM2F0k09SHz0YwRINYA9



¡Y LO CONSEGUIMOS!

PK8fYLZg2hnHSz83plBL1iEPKdD3QToB
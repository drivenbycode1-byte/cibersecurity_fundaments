tail = última línea creada
head = primera línea creada
awk = es más específico. podemos usarlo para buscar información exacta con firentes comandos asociados, como por ejemplo buscar el argumento exacto de una línea de comandos
oneline = inet 192.168.1.46/24 brd 192.168.1.255 scope global dynamic noprefixroute ens33
> ip a | grep ens33 | tail -n 1 | awk "{print $2}'  -> le estamos diciendo que imprima el segundo argumento
192.168.1.46/24

-n = sirve para indicar, entre otras cosas, cuantas líneas queremos mostrar
> ip a | grep ens33 | tail -n 1

también podemos usar de otras maneras el awk, como delimitar algo exacto. Siguien con el mismo oneline le pediremos algo más específico
inet 192.168.1.46/24 brd 192.168.1.255 scope global dynamic noprefixroute ens33
> ip a | grep ens33 | tail -n 1 | awk "{print $2}' | awk "{print $1}' FS="/" --> me quiero quedar con el primer argumetno FS= tomando como delimitador la narra "/"
192.168.1.46

cut = sirve para extraer parte específica del texto unsadno un -d junto con algo que nos indica que va a dividir el texto.
-f = field. usado con algún número para indicar que campo useremos después d eun delimitador
inet 192.168.1.46/24 brd 192.168.1.255 scope global dynamic noprefixroute ens33
> ip a | grep ens33 | tail -n 1 | awk "{print $2}' | cut -d '/' -f 1  --> el delimitador -d que e sla barra '/' mee quiero quedar con el field -f 1, o el primero (lado izquierdo)
192.168.1.46

tr = sustituye o elimina carácteres
> ip a | grep ens33 | tail -n 1 | awk "{print $2}' | tr '/' ' ' | awk "{print $1}'    --> quiero convertir tr las barras a espacios ' ' par después quedarme con el primer argumento
192.168.1.46/24 -- --> 192.168.1.46 24 = 192.168.1.46

-e = interpreta caracteres especiales como saltos de línea
\n = saltos de línea

Si no tenemos permiso de ejecución podemos ahcer un:
> chmos +x {archivo}
o simplemente si no lo tenemos podemos hacer un
:
> bash {archivo}
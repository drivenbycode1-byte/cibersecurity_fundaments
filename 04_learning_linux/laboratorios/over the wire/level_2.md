Nos econtramos en la situación de ue debemos abrir un archivo que posee la contreseña pero tierne espacios

lo que hice fue decirle a la shell que no me quedan más opciones con --
> bandit2@bandit:~$ cat -- "--spaces in this filename--"
7ZZ2LFrykP2zEyvBl4m3clcL7tGYJPME

poemod usar comando
> cat ./--*

qque es lo mismo que;
> cat /home/bandit2/*

lo mismo:
> cat "./--spaces in this filename--"

algo especial es la redirecciónd e entrada, un stdin
> cat < "./--spaces in this filename--"

podemos usar comodinos o wildcards, le decimos a la temrinal que nos abra un archivo que tiene un s y lo demás son datos que dezconozco
> cat s*

al tener solo un archivo
> cat /home/bandit2/*
¡A NIVEL 3!
Para no tener que estar poniendo un y o un n para aceptar procesos, podemos simplemente usar -f al final, por ejemplo:
- rm prueba.txt -f / rm -f file.txt

lsattr = mustra los atributos extendidos del archivo, mientras que
chattr = asigna o cambia atributos de la siguiente manera:
+ Anade atributo
- quita atributo
= fija unicamente atributos asignados y borra los anteriores

comandos que suelen usarse:
+i = inmutable:  El archivo no puede modificarse, renombrarse, borrarse ni enlazarse. Incluso root necesita quitar este atributo primero.

* Si agregamos un -V al final, esto significa verbose que es una salida detallada de la version del archivo o programa

Ejemplo:
❯ chattr +i -V prueba_2
chattr 1.47.4 (6-Mar-2025)
Flags of prueba_2 set as ----i---------e-------

Como decía, ni root puede borrar el archivo +i, pero podemos con root quitarle ese privilegio al archivo con:
❯ chattr -i -V prueba_2


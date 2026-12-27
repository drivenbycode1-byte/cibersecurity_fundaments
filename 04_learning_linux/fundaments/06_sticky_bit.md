chmod g+w,o+w pruebas_2 = chmod 777 prueba_2 (asumiendo que el dueño tiene todos los privilegios y grupos y otros ya puede leer y escribir dentro de este directorio y sus archivos)

IMPORTANTE > Si tenemos un archivos prueba.txt que no tiene permisos ni de grupos ni otros, solo de lectura, pero su directorio pruebas_2 (lo que precede) si tiene permisos, entonces este archivo puedes ser borrado por cualquier grupo y usuarios, entonces, qué hacemos:

chmod +t pruebas_2 

Al ahcer lo anterior, blindamos la carpeta y alfinal nos sale esto: drwxrwxrwt, una t, hacemos un sticky bit pero esto nos impide boprar a pesar de que tenga la w

En fin, el Sticky Bit sirve para que, aunque muchos suarios puedan modifiar un archivod, nadie puede eliminarlo o renombrarlo. El renombrar o el eliminar pasa cuando los usuarios tienen permisos de escritura

sticky bit significar agregar una capa más de bit al arvhico original, o sea si tenemos un 777, se le agrergaría un 1, o sea quedaría con 1777
en el caso de querer borrarlo se aplica un 0, om sae quedaría 0777
exec = ejecutar
exec 3<> file = crea un archivo llamado file
file = detecta tipo de archivo con los primeros bytes, los MAgic Numbers
< = es un desciptor de solo lectura
> = para escribir, descriptor
<> = se lee y se escribe
>&3 = se envía el output a un mediante el descriptor > a x archivo
** lo anterior se almacena en formato append, o sea, lo va anexando debajo sin sobreescibir
exec 3>&- = siginifica que se cierra el descriptor de archivo, o sea, el 3 deja de existir. el 3 funciona como el nombre momentáneo de algun archivo para trabajar más fluido
exec 8>&5 = aquí con estos descriptores de archivo le digo que me copie todo lo que tiene 5 en el archivo 8
exec 8>&5- = se crea la copia y se cierra el que ha sido copioiado
estos anteriores son descriptores de archivos personalizados, diferentes al apartado anterior que teníamos 0. 1 y 2
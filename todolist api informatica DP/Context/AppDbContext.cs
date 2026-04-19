using Microsoft.EntityFrameworkCore;
using todolist_api_informatica_DP.Models;

namespace todolist_api_informatica_DP.Context
{
    public class AppDbContext : DbContext
    {
        /*dbcontext:
         Abrir y cerrar la conexión a la base de datos.
        Mapear tus clases C# (llamadas entidades) con las tablas reales.
        Guardar, actualizar, eliminar y consultar datos usando objetos, sin escribir SQL directamente.*/

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        /*AppDbContext es tu contexto personalizado, y cada instancia representa una “sesión” con la base de datos.
          El constructor recibe DbContextOptions (que indica cómo conectarse: qué base de datos, cadena de conexión, proveedor, etc.).*/


        /*dbset:
        Mapear tus clases C# (llamadas entidades) con las tablas reales de la base de datos.
        Guardar, actualizar, eliminar y consultar datos usando objetos, sin escribir SQL directamente.*/
        public DbSet<TodoItems> TodoItems { get; set; }
        public DbSet<Personas> Personas { get; set; }

        /*Como se usa:
        using (var context = new AppDbContext(options))
        {
            // Crear un nuevo registro
            var item = new TodoItems { Name = "Aprender EF Core", IsComplete = false };

            context.TodoItems.Add(item);

            // Guardar en la base de datos
            context.SaveChanges();

            // Leer registros
            var todos = context.TodoItems.ToList();

            // Modificar
            var tarea = context.TodoItems.First();
            tarea.IsComplete = true;
            context.SaveChanges();
        }*/
    }
}

using Microsoft.EntityFrameworkCore;
using todolist_api_informatica_DP.Context;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
var connectionString = builder.Configuration.GetConnectionString("Connection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connectionString));

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

/*UseDefaultFiles() habilita la búsqueda automática de archivos 
  predeterminados cuando un cliente solicita una URL sin especificar un archivo.
  ej: https:tusitio.com
  el servidor busca automáticamente un archivo como:
    index.html
    default.html
    index.htm
    default.htm
  en la carpeta raíz configurada (por defecto, wwwroot).*/
app.UseDefaultFiles();

/*UseStaticFiles() en ASP.NET Core se usa para servir archivos estáticos (como HTML, CSS, JS, imágenes, fuentes, etc.) 
  directamente al cliente desde el servidor web.
  En palabras simples.
  Permite que tu aplicación entregue archivos directamente del disco al 
  navegador sin pasar por controladores o lógica de C#.
 ej:
 wwwroot
 ├── index.html
 ├── css/
 │    └── style.css
 └── js/
      └── script.js
  Esto permite:
   / → devuelve index.html
   /css/style.css → devuelve ese archivo CSS
   /js/script.js → devuelve ese JS*/
app.UseStaticFiles();

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

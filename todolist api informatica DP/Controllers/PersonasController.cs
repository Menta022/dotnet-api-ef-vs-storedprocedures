using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using todolist_api_informatica_DP.Context;
using todolist_api_informatica_DP.Models;

namespace todolist_api_informatica_DP.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PersonasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PersonasController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Personas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Personas>>> GetPersonas()
        {
            return await _context.Personas.ToListAsync();
        }

        // GET: api/Personas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Personas>> GetPersonas(int id)
        {
            var personas = await _context.Personas.FindAsync(id);

            if (personas == null)
            {
                return NotFound();
            }

            return personas;
        }

        // PUT: api/Personas/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPersonas(int id, Personas personas)
        {
            if (id != personas.id)
            {
                return BadRequest();
            }

            _context.Entry(personas).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PersonasExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Personas
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Personas>> PostPersonas(Personas personas)
        {
            _context.Personas.Add(personas);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetPersonas", new { id = personas.id }, personas);
        }

        // DELETE: api/Personas/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePersonas(int id)
        {
            var personas = await _context.Personas.FindAsync(id);
            if (personas == null)
            {
                return NotFound();
            }

            _context.Personas.Remove(personas);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PersonasExists(int id)
        {
            return _context.Personas.Any(e => e.id == id);
        }

        /*=================================================================*/
        /*Sotored procedure*/


        // ========================
        // 1️⃣ LISTAR PERSONAS
        // ========================
        // api/Personas/listar
        [HttpGet("listar")]
        public async Task<ActionResult<IEnumerable<Personas>>> GetListaPersonas()
        {
            return await _context.Personas
                .FromSqlRaw("EXEC spListaPersonas")
                .ToListAsync();
        }

        // ========================
        // 2️⃣ AGREGAR PERSONA
        // ========================
        // api/Personas/agregar
        [HttpPost("agregar")]
        public async Task<IActionResult> AgregarPersona(Personas persona) //[FromBody]
        {
            try
            {
                var sql = "EXEC spNuevaPersona @Nombre, @Apellido, @Edad, @DNI";
                await _context.Database.ExecuteSqlRawAsync(sql,
                    new SqlParameter("@Nombre", persona.Nombre),
                    new SqlParameter("@Apellido", persona.apellido),
                    new SqlParameter("@Edad", persona.edad),
                    new SqlParameter("@DNI", persona.DNI)
                );

                return Ok(new { mensaje = "Persona registrada correctamente" });
            }
            catch (SqlException ex)
            {
                if (ex.Number == 50001) // error personalizado del THROW
                    return BadRequest(new { mensaje = ex.Message });

                return StatusCode(500, new { mensaje = "Error interno del servidor", detalle = ex.Message });
            }
        }

        // ========================
        // 3️⃣ MODIFICAR PERSONA
        // ========================
        // api/Personas/modificar/1
        [HttpPut("modificar/{id}")]
        public async Task<IActionResult> ModificarPersona(int id, Personas persona) //[FromBody]
        {
            try
            {
                var sql = "EXEC spModificarPersona @id, @Nombre, @Apellido, @Edad, @DNI";
                await _context.Database.ExecuteSqlRawAsync(sql,
                    new SqlParameter("@id", id),
                    new SqlParameter("@Nombre", persona.Nombre),
                    new SqlParameter("@Apellido", persona.apellido),
                    new SqlParameter("@Edad", persona.edad),
                    new SqlParameter("@DNI", persona.DNI)
                );

                return Ok(new { mensaje = "Persona modificada correctamente" });
            }
            catch (SqlException ex)
            {
                return StatusCode(500, new { mensaje = ex.Message });
            }
        }

        // ========================
        // 4️⃣ ELIMINAR PERSONA
        // ========================
        // api/Personas/borrar/1
        [HttpDelete("borrar/{id}")]
        public async Task<IActionResult> BorrarPersona(int id)
        {
            try
            {
                var sql = "EXEC spBorrarPersona @id";
                await _context.Database.ExecuteSqlRawAsync(sql, new SqlParameter("@id", id));

                return Ok(new { mensaje = "Persona eliminada correctamente" });
            }
            catch (SqlException ex)
            {
                if (ex.Number == 50001) // error THROW del SP
                    return BadRequest(new { mensaje = ex.Message });

                return StatusCode(500, new { mensaje = "Error interno", detalle = ex.Message });
            }
        }

        // ========================
        // 5️⃣ VER PERSONA POR NOMBRE
        // ========================
        // api/Personas/buscar/pepe
        [HttpGet("buscar/{nombre}")]
        public async Task<ActionResult<IEnumerable<Personas>>> VerPersonaPorNombre(string nombre)
        {
            var personas = await _context.Personas
                .FromSqlRaw("EXEC spVerPersonaNombre @nombre", new SqlParameter("@nombre", nombre))
                .ToListAsync();

            if (personas.Count == 0)
                return NotFound(new { mensaje = "No se encontró ninguna persona con ese nombre" });

            return Ok(personas);
        }
    }
}

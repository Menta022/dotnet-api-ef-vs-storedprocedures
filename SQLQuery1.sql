create database DB_ToDoList

use DB_ToDoList

select * from TodoItems

create table TodoItems(
	id int primary key identity,
	Name nvarchar(max),
	IsComplete bit
)

insert into TodoItems (Name, IsComplete)
values ('retirar libros',1),
('retirar encomienda',0),
('programar en .NET',1)

create table Personas(
	id int identity primary key,
	Nombre varchar(50),
	apellido varchar(50),
	edad int,
	DNI char(8) unique
)


select * from personas

insert into personas (Nombre, apellido, edad, DNI)
values ('Pepa','Pig',18,'12111111')

create procedure spListaPersonas
as
begin
	select * from personas
end

create procedure spNuevaPersona
@Nombre varchar(50),
@Apellido varchar(50),
@Edad int,
@DNI char(8)
as
begin
	if exists (select DNI from personas where DNI = @DNI)
	begin
		--SELECT 0 AS Exito, 'El DNI ya está registrado' AS Mensaje;
		THROW 50001, 'El DNI ya está registrado', 1;
	end
	else
	begin
		insert into Personas (Nombre,Apellido,edad, DNI)
		values (@Nombre,@Apellido,@Edad,@DNI)
	end
end

create procedure spModificarPersona
@id int,
@Nombre varchar(50),
@Apellido varchar(50),
@Edad int,
@DNI char(8)
as
begin
	update Personas set Nombre = @Nombre, apellido =@Apellido, edad = @Edad, DNI = @dni where id = @id
end

create procedure spBorrarPersona
@id int
as
begin
	if exists(select id from personas where id = @id)
	begin
		delete from personas where id = @id
	end
	else
	begin
		throw 50001, 'el usuario ya no existe',1;
	end
end

create procedure spVerPersonaNombre
@nombre varchar(50)
as
begin
	select * from Personas where Nombre = @nombre
end


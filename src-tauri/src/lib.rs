use rusqlite::{params, Connection};
use serde_json::json;

#[tauri::command]
fn login(
    correo: String,
    password: String,
) -> Result<String, String> {

    if correo == "admin@comunidad.com"
        && password == "123456"
    {
        Ok(json!({
            "nombre": "Administrador",
            "rol": "ADMIN"
        })
        .to_string())
    } else {
        Err("Credenciales incorrectas".into())
    }
}

#[tauri::command]
fn crear_familia() -> Result<i64, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT INTO familias DEFAULT VALUES",
        [],
    )
    .map_err(|e| e.to_string())?;

    Ok(conn.last_insert_rowid())
}

#[tauri::command]
fn crear_integrante(
    familia_id: i64,
    vigencia: String,
    resguardo: String,
    comunidad_indigena: String,
    tipo_identificacion: String,
    numero_documento: String,
    nombres: String,
    apellidos: String,
    fecha_nacimiento: String,
    parentesco: String,
    sexo: String,
    estado_civil: String,
    profesion: String,
    escolaridad: String,
    direccion: String,
    telefono: String,
    usuario: String,
    cabeza_familia: bool,
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    conn.execute(

    "
        apellidos,

        fecha_nacimiento,

        parentesco,

        sexo,

        estado_civil,

        profesion,

        escolaridad,

        direccion,

        telefono,

        usuario,

        cabeza_familia

    )

    VALUES (

        ?1, ?2, ?3, ?4, ?5, ?6,

        ?7, ?8, ?9, ?10, ?11,

        ?12, ?13, ?14, ?15,

        ?16, ?17, ?18
    )
    ",

    params![

        familia_id,

        vigencia,

        resguardo,

        comunidad_indigena,

        tipo_identificacion,

        numero_documento,

        nombres,

        apellidos,

        fecha_nacimiento,

        parentesco,

        sexo,

        estado_civil,

        profesion,

        escolaridad,

        direccion,

        telefono,

        usuario,

        cabeza_familia,
    ]
)
.map_err(|e| e.to_string())?;
    Ok("Integrante registrado".into())
}
#[tauri::command]
fn listar_familias() -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT
            f.id,

            i.nombres,
            i.apellidos,

            i.comunidad_indigena,
            i.numero_documento,

            (
                SELECT COUNT(*)
                FROM integrantes
                WHERE familia_id = f.id
            ) as integrantes

        FROM familias f

        LEFT JOIN integrantes i
            ON i.familia_id = f.id
            AND i.cabeza_familia = 1

        ORDER BY f.id DESC
        "
    ).map_err(|e| e.to_string())?;

    let familias = stmt.query_map([], |row| {

        Ok(json!({

            "id": row.get::<_, i32>(0)?,

            "nombres":
                row.get::<_, Option<String>>(1)?
                    .unwrap_or_default(),

            "apellidos":
                row.get::<_, Option<String>>(2)?
                    .unwrap_or_default(),

            "cabeza_hogar": format!(
                "{} {}",

                row.get::<_, Option<String>>(1)?
                    .unwrap_or_default(),

                row.get::<_, Option<String>>(2)?
                    .unwrap_or_default()
            ),

            "comunidad_indigena":
                row.get::<_, Option<String>>(3)?
                    .unwrap_or_default(),

            "numeroDocumento":
                row.get::<_, Option<String>>(4)?
                    .unwrap_or_default(),

            "integrantes":
                row.get::<_, i32>(5)?,
        }))
    }).map_err(|e| e.to_string())?;

    let mut resultado = Vec::new();

    for familia in familias {

        match familia {

            Ok(f) => resultado.push(f),

            Err(e) => {
                println!("Error familia: {:?}", e);
            }
        }
    }

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn obtener_integrantes(
    familia_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            id,

            numero_documento,

            nombres,

            apellidos,

            fecha_nacimiento,

            parentesco,

            sexo

        FROM integrantes

        WHERE familia_id = ?
        "
    ).map_err(|e| e.to_string())?;

    let integrantes = stmt.query_map(
        [familia_id],
        |row| {

            Ok(json!({

                "id":
                    row.get::<_, i32>(0)?,

                "numeroDocumento":

                    row.get::<_, Option<String>>(1)?
                        .unwrap_or_default(),

                "nombres":

                    row.get::<_, Option<String>>(2)?
                        .unwrap_or_default(),

                "apellidos":

                    row.get::<_, Option<String>>(3)?
                        .unwrap_or_default(),

                "fecha_nacimiento":

                    row.get::<_, Option<String>>(4)?
                        .unwrap_or_default(),

                "parentesco":

                    row.get::<_, Option<String>>(5)?
                        .unwrap_or_default(),

                "sexo":

                    row.get::<_, Option<String>>(6)?
                        .unwrap_or_default(),
            }))
        }
    ).map_err(|e| e.to_string())?;

    let mut resultado = Vec::new();

    for integrante in integrantes {

        resultado.push(
            integrante
                .map_err(|e| e.to_string())?
        );
    }

    Ok(json!(resultado).to_string())
}

#[tauri::command]
fn obtener_integrante(
    integrante_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

        vigencia,
        resguardo,
        comunidad_indigena,
        tipo_identificacion,
        numero_documento,
        nombres,
        apellidos,
        fecha_nacimiento,
        parentesco,
        sexo,
        estado_civil,
        profesion,
        escolaridad,
        direccion,
        telefono,
        usuario,
        cabeza_familia

        FROM integrantes

        WHERE id = ?
        "
    ).map_err(|e| e.to_string())?;

    let integrante = stmt.query_row(

        [integrante_id],

        |row| {

            Ok(json!({

                "vigencia":
                    row.get::<_, Option<String>>(0)?
                        .unwrap_or_default(),

                "resguardo":
                    row.get::<_, Option<String>>(1)?
                        .unwrap_or_default(),

                "comunidadIndigena":
                    row.get::<_, Option<String>>(2)?
                        .unwrap_or_default(),

                "tipoIdentificacion":
                    row.get::<_, Option<String>>(3)?
                        .unwrap_or_default(),

                "numeroDocumento":
                    row.get::<_, Option<String>>(4)?
                        .unwrap_or_default(),

                "nombres":
                    row.get::<_, Option<String>>(5)?
                        .unwrap_or_default(),

                "apellidos":
                    row.get::<_, Option<String>>(6)?
                        .unwrap_or_default(),

                "fechaNacimiento":
                    row.get::<_, Option<String>>(7)?
                        .unwrap_or_default(),

                "parentesco":
                    row.get::<_, Option<String>>(8)?
                        .unwrap_or_default(),

                "sexo":
                    row.get::<_, Option<String>>(9)?
                        .unwrap_or_default(),

                "estadoCivil":
                    row.get::<_, Option<String>>(10)?
                        .unwrap_or_default(),

                "profesion":
                    row.get::<_, Option<String>>(11)?
                        .unwrap_or_default(),

                "escolaridad":
                    row.get::<_, Option<String>>(12)?
                        .unwrap_or_default(),

                "direccion":
                    row.get::<_, Option<String>>(13)?
                        .unwrap_or_default(),

                "telefono":
                    row.get::<_, Option<String>>(14)?
                        .unwrap_or_default(),

                "usuario":
                    row.get::<_, Option<String>>(15)?
                        .unwrap_or_default(),

                "cabezaFamilia":
                    row.get::<_, bool>(16)?,
            }))
        }

    ).map_err(|e| e.to_string())?;

    Ok(integrante.to_string())
}
#[tauri::command]
fn actualizar_integrante(

    integrante_id: i32,

    vigencia: String,

    resguardo: String,

    comunidad_indigena: String,

    direccion: String,

    usuario: String,

    tipo_identificacion: String,

    numero_documento: String,

    nombres: String,

    apellidos: String,

    fecha_nacimiento: String,

    parentesco: String,

    sexo: String,

    estado_civil: String,

    profesion: String,

    escolaridad: String,

    telefono: String,

) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "
        UPDATE integrantes
        SET

            vigencia = ?1,

            resguardo = ?2,

            comunidad_indigena = ?3,

            direccion = ?4,

            usuario = ?5,

            tipo_identificacion = ?6,

            numero_documento = ?7,

            nombres = ?8,

            apellidos = ?9,

            fecha_nacimiento = ?10,

            parentesco = ?11,

            sexo = ?12,

            estado_civil = ?13,

            profesion = ?14,

            escolaridad = ?15,

            telefono = ?16

        WHERE id = ?17
        ",
        params![

            vigencia,

            resguardo,

            comunidad_indigena,

            direccion,

            usuario,

            tipo_identificacion,

            numero_documento,

            nombres,

            apellidos,

            fecha_nacimiento,

            parentesco,

            sexo,

            estado_civil,

            profesion,

            escolaridad,

            telefono,

            integrante_id,
        ]
    ).map_err(|e| e.to_string())?;

    Ok(())
}
#[tauri::command]
fn obtener_familia(
    familia_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
    SELECT
        vigencia,
        resguardo,
        comunidad_indigena,
        direccion,
        usuario,
        nombres,
        apellidos
    FROM integrantes
    WHERE familia_id = ?
    AND cabeza_familia = true
    LIMIT 1
    "
    ).map_err(|e| e.to_string())?;

    let familia = stmt.query_row(
        [familia_id],
        |row| {

            Ok(json!({

    "vigencia":
        row.get::<_, Option<String>>(0)?
    .unwrap_or_default(),

    "resguardo":
        row.get::<_, Option<String>>(1)?
    .unwrap_or_default(),

    "comunidadIndigena":
        row.get::<_, Option<String>>(2)?
    .unwrap_or_default(),

    "direccion":
        row.get::<_, Option<String>>(3)?
    .unwrap_or_default(),

    "usuario":
        row.get::<_, Option<String>>(4)?
    .unwrap_or_default(),

    "nombres":
        row.get::<_, Option<String>>(5)?
    .unwrap_or_default(),

    "apellidos":
        row.get::<_, Option<String>>(6)?
    .unwrap_or_default(),
}))
        }
    ).map_err(|e| e.to_string())?;

    Ok(familia.to_string())
}

#[tauri::command]
fn eliminar_integrante(
    integrante_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "
        DELETE FROM integrantes
        WHERE id = ?
        ",
        [integrante_id]
    ).map_err(|e| e.to_string())?;

    Ok(
        "Integrante eliminado".to_string()
    )
}

#[tauri::command]
fn eliminar_familia(
    familia_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "
        DELETE FROM integrantes
        WHERE familia_id = ?
        ",
        [familia_id]
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "
        DELETE FROM familias
        WHERE id = ?
        ",
        [familia_id]
    ).map_err(|e| e.to_string())?;

    Ok(
        "Familia eliminada".to_string()
    )
}
#[tauri::command]
fn buscar_integrantes()
-> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

        id,
        familia_id,
        nombres,
        apellidos,
        numero_documento,
        parentesco

        FROM integrantes
        "
    ).map_err(|e| e.to_string())?;

    let integrantes = stmt.query_map(
        [],
        |row| {

            Ok(json!({

                "id":
                    row.get::<_, i32>(0)?,

                "familia_id":
                    row.get::<_, i32>(1)?,

                "nombres":
                    row.get::<_, String>(2)?,

                "apellidos":
                    row.get::<_, String>(3)?,

                "numeroDocumento":
                    row.get::<_, String>(4)?,

                "parentesco":
                    row.get::<_, String>(5)?,
            }))
        }
    ).map_err(|e| e.to_string())?;

    let mut resultado = Vec::new();

    for integrante in integrantes {

        resultado.push(
            integrante
                .map_err(|e| e.to_string())?
        );
    }

    Ok(json!(resultado).to_string())
}

#[tauri::command]
fn obtener_estadisticas()
-> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let total_familias: i32 =
        conn.query_row(
            "
            SELECT COUNT(*)
            FROM familias
            ",
            [],
            |row| row.get(0)
        ).map_err(|e| e.to_string())?;

    let total_integrantes: i32 =
        conn.query_row(
            "
            SELECT COUNT(*)
            FROM integrantes
            ",
            [],
            |row| row.get(0)
        ).map_err(|e| e.to_string())?;

    let hombres: i32 =
        conn.query_row(
            "
            SELECT COUNT(*)
            FROM integrantes
            WHERE UPPER(TRIM(sexo)) IN ('MASCULINO', 'M')
            ",
            [],
            |row| row.get(0)
        ).map_err(|e| e.to_string())?;

    let mujeres: i32 =
        conn.query_row(
            "
            SELECT COUNT(*)
            FROM integrantes
            WHERE UPPER(TRIM(sexo)) IN ('FEMENINO', 'F')
            ",
            [],
            |row| row.get(0)
        ).map_err(|e| e.to_string())?;
    
    let total_actividades: i32 =
    conn.query_row(

        "SELECT COUNT(*) FROM actividades",

        [],

        |row| row.get(0),

    )
    .map_err(|e| e.to_string())?;

    Ok(json!({

        "familias":
            total_familias,

        "integrantes":
            total_integrantes,

        "hombres":
            hombres,

        "mujeres":
            mujeres,
        
        "actividades": 
            total_actividades,

    }).to_string())
}

#[tauri::command]
fn obtener_actividad_reciente(
) -> Result<String, String> {

    let conn =
        Connection::open("comunidad.db")
            .map_err(|e| e.to_string())?;

    let mut actividades = Vec::new();

    let mut stmt = conn.prepare(
        "
        SELECT
            i.nombres,
            i.apellidos
        FROM integrantes i
        WHERE i.cabeza_familia = 1
        ORDER BY i.familia_id DESC
        LIMIT 5
        "
    )
    .map_err(|e| e.to_string())?;

    let rows = stmt.query_map(
        [],
        |row| {
            Ok(json!({
                "tipo": "familia",
                "mensaje": format!(
                    "Nueva familia registrada: {} {}",
                    row.get::<_, String>(0)?,
                    row.get::<_, String>(1)?,
                )
            }))
        }
    )
    .map_err(|e| e.to_string())?;

    for row in rows {
        actividades.push(row.map_err(|e| e.to_string())?);
    }

    let mut stmt = conn.prepare(
        "
        SELECT titulo
        FROM actividades
        ORDER BY id DESC
        LIMIT 5
        "
    )
    .map_err(|e| e.to_string())?;

    let rows = stmt.query_map(
        [],
        |row| {
            Ok(json!({
                "tipo": "actividad",
                "mensaje": format!(
                    "Nueva actividad: {}",
                    row.get::<_, String>(0)?,
                )
            }))
        }
    )
    .map_err(|e| e.to_string())?;

    for row in rows {
        actividades.push(row.map_err(|e| e.to_string())?);
    }

    Ok(json!(actividades).to_string())
}

#[tauri::command]
fn crear_actividad(
    titulo: String,
    descripcion: String,
    fecha: String,
    hora: String,
    lugar: String,
    responsable: String,
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO actividades (

            titulo,

            descripcion,

            fecha,

            hora,

            lugar,

            responsable

        )

        VALUES (

            ?1, ?2, ?3, ?4, ?5, ?6

        )
        ",
        params![

            titulo,

            descripcion,

            fecha,

            hora,

            lugar,

            responsable,

        ]
    )
    .map_err(|e| e.to_string())?;

    Ok("Actividad registrada".into())
}

#[tauri::command]
fn obtener_actividades() -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            id,

            titulo,

            descripcion,

            fecha,

            hora,

            lugar,

            responsable,

            estado

        FROM actividades

        ORDER BY fecha DESC
        "
    )
    .map_err(|e| e.to_string())?;

    let actividades = stmt
        .query_map([], |row| {

            Ok(json!({

                "id": row.get::<_, i64>(0)?,

                "titulo": row.get::<_, String>(1)?,

                "descripcion": row.get::<_, String>(2)?,

                "fecha": row.get::<_, String>(3)?,

                "hora": row.get::<_, String>(4)?,

                "lugar": row.get::<_, String>(5)?,

                "responsable": row.get::<_, String>(6)?,

                "estado": row.get::<_, String>(7)?,

            }))
        })
        .map_err(|e| e.to_string())?;

    let mut resultado = Vec::new();

    for actividad in actividades {

        resultado.push(
            actividad.map_err(|e| e.to_string())?
        );
    }

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn obtener_actividad(
    id: i64
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            id,

            titulo,

            descripcion,

            fecha,

            hora,

            lugar,

            responsable,

            estado,

            asistencia_cerrada

        FROM actividades

        WHERE id = ?1
        "
    )
    .map_err(|e| e.to_string())?;

    let actividad = stmt.query_row(
        [id],
        |row| {

            Ok(json!({

                "id":
                    row.get::<_, i64>(0)?,

                "titulo":
                    row.get::<_, String>(1)?,

                "descripcion":
                    row.get::<_, String>(2)?,

                "fecha":
                    row.get::<_, String>(3)?,

                "hora":
                    row.get::<_, String>(4)?,

                "lugar":
                    row.get::<_, String>(5)?,

                "responsable":
                    row.get::<_, String>(6)?,

                "estado":
                    row.get::<_, String>(7)?,

                "asistencia_cerrada":
                    row.get::<_, i64>(8)?,

            }))
        }
    )
    .map_err(|e| e.to_string())?;

    Ok(actividad.to_string())
}

#[tauri::command]
fn actualizar_actividad(
    id: i64,
    titulo: String,
    descripcion: String,
    fecha: String,
    hora: String,
    lugar: String,
    responsable: String,
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    conn.execute(
        "
        UPDATE actividades
        SET

            titulo = ?1,

            descripcion = ?2,

            fecha = ?3,

            hora = ?4,

            lugar = ?5,

            responsable = ?6

        WHERE id = ?7
        ",
        params![

            titulo,

            descripcion,

            fecha,

            hora,

            lugar,

            responsable,

            id

        ]
    )
    .map_err(|e| e.to_string())?;

    Ok("Actividad actualizada".into())
}

#[tauri::command]
fn eliminar_actividad(
    id: i64
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    conn.execute(
        "
        DELETE FROM actividades
        WHERE id = ?1
        ",
        [id]
    )
    .map_err(|e| e.to_string())?;

    Ok("Actividad eliminada".into())
}

#[tauri::command]
fn guardar_asistencias(
    actividad_id: i64,
    asistentes: Vec<i64>,
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    // Verificar si la asistencia está cerrada
    let cerrada: i64 = conn.query_row(
        "
        SELECT asistencia_cerrada

        FROM actividades

        WHERE id = ?1
        ",
        [actividad_id],
        |row| row.get(0),
    )
    .map_err(|e| e.to_string())?;

    if cerrada == 1 {

        return Err(
            "La asistencia está cerrada y no puede modificarse"
                .into()
        );
    }

    conn.execute(
        "
        DELETE FROM asistencias
        WHERE actividad_id = ?1
        ",
        [actividad_id]
    )
    .map_err(|e| e.to_string())?;

    for integrante_id in asistentes {

        conn.execute(
            "
            INSERT INTO asistencias (

                actividad_id,

                integrante_id,

                asistio

            )

            VALUES (

                ?1,

                ?2,

                1

            )
            ",
            params![

                actividad_id,

                integrante_id

            ]
        )
        .map_err(|e| e.to_string())?;
    }

    Ok("Asistencias guardadas".into())
}
#[tauri::command]
fn obtener_asistencias_actividad(
    actividad_id: i64,
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT integrante_id

        FROM asistencias

        WHERE actividad_id = ?1
        "
    )
    .map_err(|e| e.to_string())?;

    let filas = stmt.query_map(
        [actividad_id],
        |row| {

            Ok(
                row.get::<_, i64>(0)?
            )
        }
    )
    .map_err(|e| e.to_string())?;

    let mut asistentes = Vec::new();

    for fila in filas {

        asistentes.push(
            fila.map_err(|e| e.to_string())?
        );
    }

    Ok(
        json!(asistentes)
            .to_string()
    )
}
#[tauri::command]
fn obtener_estado_asistencia(
    actividad_id: i64,
) -> Result<bool, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    let estado: i64 = conn.query_row(
        "
        SELECT asistencia_cerrada

        FROM actividades

        WHERE id = ?1
        ",
        [actividad_id],
        |row| row.get(0),
    )
    .map_err(|e| e.to_string())?;

    Ok(estado == 1)
}
#[tauri::command]
fn cerrar_asistencia(
    actividad_id: i64,
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    conn.execute(
        "
        UPDATE actividades

        SET asistencia_cerrada = 1

        WHERE id = ?1
        ",
        [actividad_id]
    )
    .map_err(|e| e.to_string())?;

    Ok(
        "Asistencia cerrada"
            .into()
    )
}
#[tauri::command]
fn listar_asistencias()
-> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            a.id,

            a.titulo,

            a.fecha,

            a.asistencia_cerrada,

            COUNT(s.id)

        FROM actividades a

        LEFT JOIN asistencias s

            ON a.id = s.actividad_id

        GROUP BY a.id

        ORDER BY a.fecha DESC
        "
    )
    .map_err(|e| e.to_string())?;

    let filas = stmt.query_map(
        [],
        |row| {

            Ok(json!({

                "id":
                    row.get::<_, i64>(0)?,

                "titulo":
                    row.get::<_, String>(1)?,

                "fecha":
                    row.get::<_, String>(2)?,

                "cerrada":
                    row.get::<_, i64>(3)? == 1,

                "cantidadAsistentes":
                    row.get::<_, i64>(4)?,

            }))
        }
    )
    .map_err(|e| e.to_string())?;

    let mut resultado = Vec::new();

    for fila in filas {

        resultado.push(
            fila.map_err(|e| e.to_string())?
        );
    }

    Ok(
        json!(resultado)
            .to_string()
    )
}

#[tauri::command]
fn obtener_detalle_asistencia(
    actividad_id: i64,
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let actividad = conn.query_row(
        "
        SELECT

            titulo,

            fecha,

            asistencia_cerrada

        FROM actividades

        WHERE id = ?1
        ",
        [actividad_id],
        |row| {

            Ok(json!({

                "titulo":
                    row.get::<_, String>(0)?,

                "fecha":
                    row.get::<_, String>(1)?,

                "cerrada":
                    row.get::<_, i64>(2)? == 1,

            }))
        }
    )
    .map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            i.nombres,

            i.apellidos,

            i.numero_documento

        FROM asistencias a

        INNER JOIN integrantes i

            ON a.integrante_id = i.id

        WHERE a.actividad_id = ?1

        ORDER BY i.apellidos
        "
    )
    .map_err(|e| e.to_string())?;

    let asistentes = stmt.query_map(
        [actividad_id],
        |row| {

            Ok(json!({

                "nombres":
                    row.get::<_, String>(0)?,

                "apellidos":
                    row.get::<_, String>(1)?,

                "documento":
                    row.get::<_, String>(2)?,

            }))
        }
    )
    .map_err(|e| e.to_string())?;

    let mut lista = Vec::new();

    for asistente in asistentes {

        lista.push(
            asistente
                .map_err(|e| e.to_string())?
        );
    }

    Ok(json!({

        "actividad":
            actividad,

        "asistentes":
            lista

    }).to_string())
}

#[tauri::command]
fn crear_movimiento(

    fecha: String,

    tipo: String,

    categoria: String,

    descripcion: String,

    valor: f64,

    actividad_id: Option<i32>,

    responsable: String,

) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    if let Some(id_actividad) = actividad_id {

    let estado: i32 = conn.query_row(

        "
        SELECT asistencia_cerrada

        FROM actividades

        WHERE id = ?
        ",

        [id_actividad],

        |row| row.get(0)

    ).map_err(|e| e.to_string())?;

    if estado == 1 {

        return Err(
            "La actividad ya fue cerrada"
                .to_string()
        );
    }
}

    conn.execute(
        "
        INSERT INTO movimientos_financieros (

            fecha,
            tipo,
            categoria,
            descripcion,
            valor,
            actividad_id,
            responsable

        )

        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
        ",
        params![

            fecha,
            tipo,
            categoria,
            descripcion,
            valor,
            actividad_id,
            responsable

        ]
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command]
fn obtener_movimientos() -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

        m.id,
        m.fecha,
        m.tipo,
        m.categoria,
        m.descripcion,
        m.valor,
        m.responsable,

        COALESCE(
           a.titulo,
           ''
        )

        FROM movimientos_financieros m

        LEFT JOIN actividades a
            ON a.id = m.actividad_id

         ORDER BY m.fecha DESC
        "
    )
    .map_err(|e| e.to_string())?;

    let movimientos = stmt
        .query_map([], |row| {

            Ok(json!({

                "id":
                    row.get::<_, i32>(0)?,

                "fecha":
                    row.get::<_, String>(1)?,

                "tipo":
                    row.get::<_, String>(2)?,

                "categoria":
                    row.get::<_, String>(3)?,

                "descripcion":
                    row.get::<_, Option<String>>(4)?
                        .unwrap_or_default(),

                "valor":
                    row.get::<_, f64>(5)?,

                "responsable":
                    row.get::<_, Option<String>>(6)?
                        .unwrap_or_default(),

                "actividad":
                    row.get::<_, Option<String>>(7)?
                        .unwrap_or_default()
            }))
        })
        .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        movimientos
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}

#[tauri::command]
fn obtener_estadisticas_tesoreria()
    -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            COALESCE(
                SUM(
                    CASE
                        WHEN tipo = 'Ingreso'
                        THEN valor
                        ELSE 0
                    END
                ),
                0
            ),

            COALESCE(
                SUM(
                    CASE
                        WHEN tipo = 'Egreso'
                        THEN valor
                        ELSE 0
                    END
                ),
                0
            )

        FROM movimientos_financieros
        "
    )
    .map_err(|e| e.to_string())?;

    let (ingresos, egresos): (f64, f64) =
        stmt.query_row([], |row| {

            Ok((
                row.get(0)?,
                row.get(1)?
            ))
        })
        .map_err(|e| e.to_string())?;

    let saldo = ingresos - egresos;

    Ok(json!({

        "ingresos": ingresos,

        "egresos": egresos,

        "saldo": saldo

    })
    .to_string())
}

#[tauri::command]
fn obtener_movimiento(
    movimiento_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            fecha,
            tipo,
            categoria,
            descripcion,
            valor,
            responsable

        FROM movimientos_financieros

        WHERE id = ?
        "
    ).map_err(|e| e.to_string())?;

    let movimiento = stmt.query_row(

        [movimiento_id],

        |row| {

            Ok(json!({

                "fecha":
                    row.get::<_, String>(0)?,

                "tipo":
                    row.get::<_, String>(1)?,

                "categoria":
                    row.get::<_, String>(2)?,

                "descripcion":
                    row.get::<_, Option<String>>(3)?
                        .unwrap_or_default(),

                "valor":
                    row.get::<_, f64>(4)?,

                "responsable":
                    row.get::<_, Option<String>>(5)?
                        .unwrap_or_default()

            }))
        }

    ).map_err(|e| e.to_string())?;

    Ok(movimiento.to_string())
}

#[tauri::command]
fn actualizar_movimiento(

    movimiento_id: i32,

    fecha: String,

    tipo: String,

    categoria: String,

    descripcion: String,

    valor: f64,

    responsable: String,

) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;
    
    let actividad_id: Option<i32> = conn.query_row(

    "
    SELECT actividad_id

    FROM movimientos_financieros

    WHERE id = ?
    ",

    [movimiento_id],

    |row| row.get(0)

)
.map_err(|e| e.to_string())?;

if let Some(id_actividad) = actividad_id {

    let estado: i32 = conn.query_row(

        "
        SELECT asistencia_cerrada

        FROM actividades

        WHERE id = ?
        ",

        [id_actividad],

        |row| row.get(0)

    )
    .map_err(|e| e.to_string())?;

    if estado == 1 {

        return Err(
            "No se puede modificar un movimiento asociado a una actividad cerrada"
                .to_string()
        );
    }
}
    conn.execute(
        "
        UPDATE movimientos_financieros

        SET

            fecha = ?1,

            tipo = ?2,

            categoria = ?3,

            descripcion = ?4,

            valor = ?5,

            responsable = ?6

        WHERE id = ?7
        ",
        params![

            fecha,

            tipo,

            categoria,

            descripcion,

            valor,

            responsable,

            movimiento_id

        ]
    ).map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command]
fn eliminar_movimiento(
    movimiento_id: i32
) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let actividad_id: Option<i32> = conn.query_row(

        "
        SELECT actividad_id

        FROM movimientos_financieros

        WHERE id = ?
        ",

        [movimiento_id],

        |row| row.get(0)

    )
    .map_err(|e| e.to_string())?;

    if let Some(id_actividad) = actividad_id {

        let estado: i32 = conn.query_row(

            "
            SELECT asistencia_cerrada

            FROM actividades

            WHERE id = ?
            ",

            [id_actividad],

            |row| row.get(0)

        )
        .map_err(|e| e.to_string())?;

        if estado == 1 {

            return Err(
                "No se puede eliminar un movimiento asociado a una actividad cerrada"
                    .to_string()
            );
        }
    }

    conn.execute(
        "
        DELETE FROM movimientos_financieros

        WHERE id = ?
        ",
        [movimiento_id]
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command]
fn obtener_actividades_tesoreria()
-> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
    "
    SELECT

        id,
        titulo

    FROM actividades

    WHERE asistencia_cerrada = 0

    ORDER BY fecha DESC
    "
)
.map_err(|e| e.to_string())?;

    let actividades = stmt
        .query_map(
            [],
            |row| {

                Ok(json!({

                    "id":
                        row.get::<_, i32>(0)?,

                    "titulo":
                        row.get::<_, String>(1)?,

                }))
            }
        )
        .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        actividades
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn obtener_resumen_financiero_actividad(
    actividad_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let ingresos: f64 = conn.query_row(

        "
        SELECT

            COALESCE(SUM(valor), 0)

        FROM movimientos_financieros

        WHERE actividad_id = ?

        AND tipo = 'Ingreso'
        ",

        [actividad_id],

        |row| row.get(0)

    ).unwrap_or(0.0);

    let egresos: f64 = conn.query_row(

        "
        SELECT

            COALESCE(SUM(valor), 0)

        FROM movimientos_financieros

        WHERE actividad_id = ?

        AND tipo = 'Egreso'
        ",

        [actividad_id],

        |row| row.get(0)

    ).unwrap_or(0.0);

    let resultado = json!({

        "ingresos": ingresos,

        "egresos": egresos,

        "saldo": ingresos - egresos

    });

    Ok(resultado.to_string())
}
#[tauri::command]
fn obtener_movimientos_actividad(
    actividad_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            fecha,
            tipo,
            categoria,
            valor,
            responsable

        FROM movimientos_financieros

        WHERE actividad_id = ?

        ORDER BY fecha DESC
        "
    ).map_err(|e| e.to_string())?;

    let movimientos = stmt
        .query_map(
            [actividad_id],
            |row| {

                Ok(json!({

                    "fecha":
                        row.get::<_, String>(0)?,

                    "tipo":
                        row.get::<_, String>(1)?,

                    "categoria":
                        row.get::<_, String>(2)?,

                    "valor":
                        row.get::<_, f64>(3)?,

                    "responsable":
                        row.get::<_, Option<String>>(4)?
                            .unwrap_or_default()

                }))
            }
        )
        .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        movimientos
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn crear_cuota(
    nombre: String,
    descripcion: String,
    valor: f64,
    obligatoria: bool,
    fecha_creacion: String,
) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO cuotas (

            nombre,
            descripcion,
            valor,
            obligatoria,
            fecha_creacion

        )

        VALUES (?1, ?2, ?3, ?4, ?5)
        ",
        params![

            nombre,
            descripcion,
            valor,
            obligatoria,
            fecha_creacion

        ]
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}
#[tauri::command]
fn listar_cuotas() -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            id,
            nombre,
            descripcion,
            valor,
            obligatoria,
            fecha_creacion

        FROM cuotas

        ORDER BY id DESC
        "
    ).map_err(|e| e.to_string())?;

    let cuotas = stmt
        .query_map([], |row| {

            Ok(json!({

                "id":
                    row.get::<_, i32>(0)?,

                "nombre":
                    row.get::<_, String>(1)?,

                "descripcion":
                    row.get::<_, Option<String>>(2)?
                        .unwrap_or_default(),

                "valor":
                    row.get::<_, f64>(3)?,

                "obligatoria":
                    row.get::<_, bool>(4)?,

                "fechaCreacion":
                    row.get::<_, String>(5)?

            }))
        })
        .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        cuotas
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn obtener_cuota(
    cuota_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let cuota = conn.query_row(
        "
        SELECT

            id,
            nombre,
            descripcion,
            valor,
            fecha_creacion
            

        FROM cuotas

        WHERE id = ?
        ",
        [cuota_id],
        |row| {

            Ok(json!({

                "id":
                    row.get::<_, i32>(0)?,

                "nombre":
                    row.get::<_, String>(1)?,

                "descripcion":
                    row.get::<_, Option<String>>(2)?
                        .unwrap_or_default(),

                "valor":
                    row.get::<_, f64>(3)?,

                "fechaCreacion":
                    row.get::<_, String>(4)?,

                

            }))
        }
    )
    .map_err(|e| e.to_string())?;

    Ok(cuota.to_string())
}
#[tauri::command]
fn actualizar_cuota(

    cuota_id: i32,

    nombre: String,

    descripcion: String,

    valor: f64,

    obligatoria: bool,

) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "
        UPDATE cuotas

        SET

            nombre = ?1,

            descripcion = ?2,

            valor = ?3,

            obligatoria = ?4

        WHERE id = ?5
        ",
        params![

            nombre,

            descripcion,

            valor,

            obligatoria,

            cuota_id

        ]
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}
#[tauri::command]
fn eliminar_cuota(
    cuota_id: i32
) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "
        DELETE FROM cuotas

        WHERE id = ?
        ",
        [cuota_id]
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}
#[tauri::command]
fn crear_pago_cuota(

    cuota_id: i32,

    integrante_id: i32,

    valor_pagado: f64,

    fecha_pago: String,

    observaciones: String,

) -> Result<(), String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    // Obtener información de la cuota

    let nombre_cuota: String = conn.query_row(
        "
        SELECT nombre

        FROM cuotas

        WHERE id = ?
        ",
        [cuota_id],
        |row| row.get(0),
    )
    .map_err(|e| e.to_string())?;

    // Obtener información del integrante

    let responsable: String = conn.query_row(
        "
        SELECT

            nombres || ' ' || apellidos

        FROM integrantes

        WHERE id = ?
        ",
        [integrante_id],
        |row| row.get(0),
    )
    .map_err(|e| e.to_string())?;

    // Registrar pago

    conn.execute(
        "
        INSERT INTO pagos_cuotas (

            cuota_id,
            integrante_id,
            valor_pagado,
            fecha_pago,
            observaciones

        )

        VALUES (?1, ?2, ?3, ?4, ?5)
        ",
        params![

            cuota_id,
            integrante_id,
            valor_pagado,
            fecha_pago,
            observaciones

        ]
    )
    .map_err(|e| e.to_string())?;

    // Registrar ingreso automáticamente

    conn.execute(
        "
        INSERT INTO movimientos_financieros (

            fecha,
            tipo,
            categoria,
            descripcion,
            valor,
            actividad_id,
            responsable

        )

        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
        ",
        params![

            fecha_pago,

            "Ingreso",

            "Cuotas",

            format!(
                "Pago cuota {}",
                nombre_cuota
            ),

            valor_pagado,

            Option::<i32>::None,

            responsable

        ]
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}
#[tauri::command]
fn listar_pagos_cuota(
    cuota_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            pc.id,

            i.nombres,

            i.apellidos,

            pc.valor_pagado,

            pc.fecha_pago,

            pc.observaciones

        FROM pagos_cuotas pc

        INNER JOIN integrantes i
            ON i.id = pc.integrante_id

        WHERE pc.cuota_id = ?

        ORDER BY pc.fecha_pago DESC
        "
    ).map_err(|e| e.to_string())?;

    let pagos = stmt
        .query_map(
            [cuota_id],
            |row| {

                Ok(json!({

                    "id":
                        row.get::<_, i32>(0)?,

                    "integrante":
                        format!(
                            "{} {}",
                            row.get::<_, String>(1)?,
                            row.get::<_, String>(2)?
                        ),

                    "valorPagado":
                        row.get::<_, f64>(3)?,

                    "fechaPago":
                        row.get::<_, String>(4)?,

                    "observaciones":
                        row.get::<_, Option<String>>(5)?
                            .unwrap_or_default()

                }))
            },
        )
        .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        pagos
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn listar_integrantes_tesoreria()
-> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            id,

            nombres,

            apellidos

        FROM integrantes

        ORDER BY nombres
        "
    ).map_err(|e| e.to_string())?;

    let integrantes = stmt
        .query_map([], |row| {

            Ok(json!({

                "id":
                    row.get::<_, i32>(0)?,

                "nombre":
                    format!(
                        "{} {}",
                        row.get::<_, String>(1)?,
                        row.get::<_, String>(2)?
                    )

            }))
        })
        .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        integrantes
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn obtener_resumen_cuota(
    cuota_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let total_integrantes: i32 =
        conn.query_row(
            "
            SELECT COUNT(*)
            FROM integrantes
            ",
            [],
            |row| row.get(0)
        )
        .map_err(|e| e.to_string())?;

    let valor_cuota: f64 =
    conn.query_row(
        "
        SELECT valor

        FROM cuotas

        WHERE id = ?
        ",
        [cuota_id],
        |row| row.get(0)
    )
    .map_err(|e| e.to_string())?;

    let pagados: i32 =
        conn.query_row(
            "
            SELECT COUNT(DISTINCT integrante_id)

            FROM pagos_cuotas

            WHERE cuota_id = ?
            ",
            [cuota_id],
            |row| row.get(0)
        )
        .map_err(|e| e.to_string())?;

    let total_recaudado: f64 =
        conn.query_row(
            "
            SELECT
                COALESCE(
                    SUM(valor_pagado),
                    0
                )

            FROM pagos_cuotas

            WHERE cuota_id = ?
            ",
            [cuota_id],
            |row| row.get(0)
        )
        .map_err(|e| e.to_string())?;

    let pendientes =
        total_integrantes - pagados;

    let valor_esperado =
    valor_cuota * total_integrantes as f64;

    let porcentaje_cumplimiento =
    if valor_esperado > 0.0 {

        (total_recaudado / valor_esperado) * 100.0

    } else {

        0.0

    };

    Ok(
    json!({

        "totalIntegrantes":
            total_integrantes,

        "pagados":
            pagados,

        "pendientes":
            pendientes,

        "totalRecaudado":
            total_recaudado,

        "valorEsperado":
            valor_esperado,

        "porcentajeCumplimiento":
            porcentaje_cumplimiento

    })
    .to_string()
)
}
#[tauri::command]
fn listar_pendientes_cuota(
    cuota_id: i32
) -> Result<String, String> {

    let conn = Connection::open(
        "comunidad.db"
    ).map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            i.id,
            i.nombres,
            i.apellidos

        FROM integrantes i

        WHERE i.id NOT IN (

            SELECT integrante_id

            FROM pagos_cuotas

            WHERE cuota_id = ?

        )

        ORDER BY
            i.nombres,
            i.apellidos
        "
    ).map_err(|e| e.to_string())?;

    let integrantes =
        stmt.query_map(
            [cuota_id],
            |row| {

                Ok(json!({

                    "id":
                        row.get::<_, i32>(0)?,

                    "nombres":
                        row.get::<_, String>(1)?,

                    "apellidos":
                        row.get::<_, String>(2)?,

                }))
            }
        )
        .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        integrantes
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}
#[tauri::command]
fn obtener_estado_pagos_cuota(
    cuota_id: i32,
) -> Result<String, String> {

    let conn = Connection::open("comunidad.db")
        .map_err(|e| e.to_string())?;

    // Obtener el valor de la cuota
    let valor_cuota: f64 = conn.query_row(
        "
        SELECT valor
        FROM cuotas
        WHERE id = ?
        ",
        [cuota_id],
        |row| row.get(0),
    )
    .map_err(|e| e.to_string())?;

    let mut stmt = conn.prepare(
        "
        SELECT

            i.id,

            i.nombres,

            i.apellidos,

            COALESCE(
                SUM(pc.valor_pagado),
                0
            ) AS total_abonado

        FROM integrantes i

        LEFT JOIN pagos_cuotas pc
            ON pc.integrante_id = i.id
            AND pc.cuota_id = ?

        GROUP BY i.id

        ORDER BY i.nombres, i.apellidos
        "
    )
    .map_err(|e| e.to_string())?;

    let rows = stmt.query_map(
        [cuota_id],
        |row| {

            let abonado: f64 = row.get(3)?;

            let faltante =
                if abonado >= valor_cuota {
                    0.0
                } else {
                    valor_cuota - abonado
                };

            let estado =
                if abonado == 0.0 {
                    "Pendiente"
                } else if abonado < valor_cuota {
                    "Abonando"
                } else {
                    "Pagada"
                };

            Ok(json!({

                "integranteId":
                    row.get::<_, i32>(0)?,

                "integrante":
                    format!(
                        "{} {}",
                        row.get::<_, String>(1)?,
                        row.get::<_, String>(2)?
                    ),

                "valorCuota":
                    valor_cuota,

                "abonado":
                    abonado,

                "faltante":
                    faltante,

                "estado":
                    estado
            }))
        }
    )
    .map_err(|e| e.to_string())?;

    let resultado: Vec<_> =
        rows
            .filter_map(Result::ok)
            .collect();

    Ok(json!(resultado).to_string())
}
pub fn run() {

    let conn =
        Connection::open("comunidad.db").unwrap();

    conn.execute(
        "CREATE TABLE IF NOT EXISTS familias (
            id INTEGER PRIMARY KEY AUTOINCREMENT
        )",
        [],
    )
    .unwrap();

    conn.execute(
        "CREATE TABLE IF NOT EXISTS integrantes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            familia_id INTEGER NOT NULL,
            vigencia TEXT,
            resguardo TEXT,
            comunidad_indigena TEXT,
            tipo_identificacion TEXT,
            numero_documento TEXT UNIQUE,
            nombres TEXT,
            apellidos TEXT,
            fecha_nacimiento TEXT,
            parentesco TEXT,
            sexo TEXT,
            estado_civil TEXT,
            profesion TEXT,
            escolaridad TEXT,
            direccion TEXT,
            telefono TEXT,
            usuario TEXT,
            cabeza_familia INTEGER,
            FOREIGN KEY(familia_id)
            REFERENCES familias(id)
        )",
        [],
    )
    .unwrap();
    
    conn.execute(
        "CREATE TABLE IF NOT EXISTS actividades (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            descripcion TEXT,
            fecha TEXT NOT NULL,
            hora TEXT,
            lugar TEXT,
            responsable TEXT,
            estado TEXT DEFAULT 'Programada',
            asistencia_cerrada INTEGER DEFAULT 0
        )",
        [],
    )
    .unwrap();

    // Añade la columna para esquemas antiguos; ignorar si ya existe
    let _ = conn.execute(
        "ALTER TABLE actividades ADD COLUMN asistencia_cerrada INTEGER DEFAULT 0",
        [],
    );

    conn.execute(
    "
    CREATE TABLE IF NOT EXISTS asistencias (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        actividad_id INTEGER NOT NULL,

        integrante_id INTEGER NOT NULL,

        asistio BOOLEAN NOT NULL,

        UNIQUE(
            actividad_id,
            integrante_id
        ),

        FOREIGN KEY (actividad_id)
            REFERENCES actividades(id),

        FOREIGN KEY (integrante_id)
            REFERENCES integrantes(id)

        )
        ",
        [],
    )
    .unwrap();
    
    conn.execute(
    "
    CREATE TABLE IF NOT EXISTS movimientos_financieros (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        fecha TEXT NOT NULL,

        tipo TEXT NOT NULL,

        categoria TEXT NOT NULL,

        descripcion TEXT,

        valor REAL NOT NULL,

        actividad_id INTEGER,

        responsable TEXT,

        FOREIGN KEY (actividad_id)
            REFERENCES actividades(id)

        )
        ",
        [],
    )
    .unwrap();
    conn.execute(
    "
    CREATE TABLE IF NOT EXISTS cuotas (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        nombre TEXT NOT NULL,

        descripcion TEXT,

        valor REAL NOT NULL,

        obligatoria INTEGER DEFAULT 1,

        fecha_creacion TEXT NOT NULL

       )
       ",
       [],
    )
    .unwrap();
    conn.execute(
    "
    CREATE TABLE IF NOT EXISTS pagos_cuotas (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        cuota_id INTEGER NOT NULL,

        integrante_id INTEGER NOT NULL,

        valor_pagado REAL NOT NULL,

        fecha_pago TEXT NOT NULL,

        observaciones TEXT,

        FOREIGN KEY (cuota_id)
            REFERENCES cuotas(id),

        FOREIGN KEY (integrante_id)
            REFERENCES integrantes(id)

    )
    ",
    [],
)
.unwrap();

    tauri::Builder::default()
        .invoke_handler(
            tauri::generate_handler![
                login,
                crear_familia,
                crear_integrante,
                listar_familias,
                obtener_integrantes,
                obtener_familia,
                obtener_integrante,
                actualizar_integrante,
                eliminar_integrante,
                eliminar_familia,
                buscar_integrantes,
                obtener_estadisticas,
                obtener_actividad_reciente,
                crear_actividad,
                obtener_actividades,
                obtener_actividad,
                actualizar_actividad,
                eliminar_actividad,
                guardar_asistencias,
                obtener_asistencias_actividad,
                obtener_estado_asistencia,
                cerrar_asistencia,
                listar_asistencias,
                obtener_detalle_asistencia,
                crear_movimiento,
                obtener_movimientos,
                obtener_estadisticas_tesoreria,
                obtener_movimiento,
                actualizar_movimiento,
                eliminar_movimiento,
                obtener_actividades_tesoreria,
                obtener_resumen_financiero_actividad,
                obtener_movimientos_actividad,
                crear_cuota,
                listar_cuotas,
                obtener_cuota,
                actualizar_cuota,
                eliminar_cuota,
                crear_pago_cuota,
                listar_pagos_cuota,
                listar_integrantes_tesoreria,
                obtener_resumen_cuota,
                listar_pendientes_cuota,
                obtener_estado_pagos_cuota,
            ],
        )
        .run(
            tauri::generate_context!(),
        )
        .expect(
            "error while running tauri application",
        );

    
}
#[allow(dead_code)]
#[derive(serde::Deserialize)]
pub struct AccountConfig {
    username: String,
    password: String,
    domain: String,
    transport: String,
    port: Option<u16>,
}

#[tauri::command]
pub fn register(_config: AccountConfig) -> Result<(), String> {
    Err("not implemented".into())
}

#[tauri::command]
pub fn call(_uri: String) -> Result<(), String> {
    Err("not implemented".into())
}

#[tauri::command]
pub fn answer(_call_id: i32) -> Result<(), String> {
    Err("not implemented".into())
}

#[tauri::command]
pub fn hangup(_call_id: i32) -> Result<(), String> {
    Err("not implemented".into())
}

#[tauri::command]
pub fn mute(_on: bool) -> Result<(), String> {
    Err("not implemented".into())
}

#[tauri::command]
pub fn dtmf(_call_id: i32, _digits: String) -> Result<(), String> {
    Err("not implemented".into())
}

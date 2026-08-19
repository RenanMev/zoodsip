#![forbid(unsafe_code)]

mod commands;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tracing_subscriber::fmt::init();

    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::register,
            commands::call,
            commands::answer,
            commands::hangup,
            commands::mute,
            commands::dtmf,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

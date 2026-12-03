/// The outfit chosen in the wardrobe, kept on disk so it survives a launcher
/// restart or a trip to another tab. The loopback catalog serves the same list
/// to the mod, so the look stays equipped in game as well.
use crate::engine::data_dir;
use serde_json::{json, Value};
use std::path::PathBuf;

fn path() -> PathBuf {
    data_dir().join("zorya-worn.json")
}

pub fn worn_items() -> Vec<Value> {
    std::fs::read_to_string(path())
        .ok()
        .and_then(|s| serde_json::from_str::<Value>(&s).ok())
        .and_then(|v| v.as_array().cloned())
        .unwrap_or_default()
}

/// Shape the mod expects: every requested player wears the saved outfit.
pub fn equipped_response(players: &[String]) -> Value {
    let items = worn_items();
    let mut out = json!({});
    let map = out.as_object_mut().expect("object");
    if players.is_empty() {
        map.insert("me".into(), Value::Array(items));
    } else {
        for p in players {
            map.insert(p.clone(), Value::Array(items.clone()));
        }
    }
    out
}

#[tauri::command]
pub fn zorya_set_worn(items: Vec<Value>) -> Result<(), String> {
    let file = path();
    std::fs::write(&file, Value::Array(items).to_string())
        .map_err(|e| format!("{}: {}", file.display(), e))
}

/// The wardrobe look (skin, cape, fitted items) lives next to the worn list so
/// an NSIS update, which replaces the install folder and its WebView cache,
/// cannot take the player's skin with it.
fn look_path() -> PathBuf {
    data_dir().join("zorya-look.json")
}

pub fn load_looks() -> Value {
    std::fs::read_to_string(look_path())
        .ok()
        .and_then(|s| serde_json::from_str::<Value>(&s).ok())
        .unwrap_or_else(|| json!({}))
}

#[tauri::command]
pub fn zorya_get_look() -> Value {
    load_looks()
}

#[tauri::command]
pub fn zorya_keep_look(nick: String, look: Value) -> Result<(), String> {
    let mut all = load_looks();
    let map = all.as_object_mut().expect("object");
    // The skin and the fitted items arrive from two different screens: merge
    // them instead of letting the second write erase the first.
    let mut kept = map.get(&nick).cloned().unwrap_or_else(|| json!({}));
    if let (Some(dst), Some(src)) = (kept.as_object_mut(), look.as_object()) {
        for (key, value) in src {
            dst.insert(key.clone(), value.clone());
        }
    }
    map.insert(nick, kept);
    let file = look_path();
    std::fs::write(&file, all.to_string()).map_err(|e| format!("{}: {}", file.display(), e))
}

use std::io::{Read, Write};
use std::net::TcpListener;
use std::thread;

const CATALOG: &str = include_str!("../resources/catalog.json");
const OWNED: &str = "{\"items\":[]}";

/// Zorya: a loopback catalog so the cosmetics wardrobe never depends on a
/// remote service. Only the three endpoints the mod asks for are answered.
pub fn start() {
    thread::spawn(|| {
        let listener = match TcpListener::bind("127.0.0.1:18089") {
            Ok(l) => l,
            Err(_) => return,
        };
        for stream in listener.incoming() {
            let Ok(mut s) = stream else { continue };
            let mut buf = [0u8; 4096];
            let n = s.read(&mut buf).unwrap_or(0);
            let req = String::from_utf8_lossy(&buf[..n]);
            let path = req.split(' ').nth(1).unwrap_or("");
            let model_path = path.split("/cosmetics/models/").nth(1).unwrap_or("").split('?').next().unwrap_or("").trim_matches('/');
            let m = crate::cosmetic_models::model(model_path);
            let (body, status): (String, &str) = if path.contains("/cosmetics/models/") && m.is_some() {
                (m.unwrap_or("{}").to_string(), "200 OK")
            } else if path.contains("/cosmetics/catalog") {
                (CATALOG.to_string(), "200 OK")
            } else if path.contains("/cosmetics/owned") {
                (OWNED.to_string(), "200 OK")
            } else if path.contains("/cosmetics/equipped") {
                let payload = req.split_once("\r\n\r\n").map(|(_, b)| b).unwrap_or("");
                let players: Vec<String> = serde_json::from_str::<serde_json::Value>(payload)
                    .ok()
                    .and_then(|v| v.get("players").cloned())
                    .and_then(|p| p.as_array().cloned())
                    .unwrap_or_default()
                    .into_iter()
                    .filter_map(|p| p.as_str().map(str::to_string))
                    .collect();
                (crate::zorya_worn::equipped_response(&players).to_string(), "200 OK")
            } else {
                ("{}".to_string(), "404 Not Found")
            };
            let resp = format!(
                "HTTP/1.1 {}\r\nContent-Type: application/json; charset=utf-8\r\nETag: W/\"zorya-free-catalog\"\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
                status, body.len(), body
            );
            let _ = s.write_all(resp.as_bytes());
        }
    });
}

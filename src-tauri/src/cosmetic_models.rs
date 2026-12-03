/// Local cosmetic models: real cached ones plus a working emote fallback.
pub fn model(name: &str) -> Option<&'static str> {
    match name {
        "crown" => Some(include_str!("../resources/models/crown.json")),
        "effect_blossom" => Some(include_str!("../resources/models/effect_blossom.json")),
        "emote_dab" => Some(include_str!("../resources/models/emote_dab.json")),
        "geometry.angel_halo" => Some(include_str!("../resources/models/geometry.angel_halo.json")),
        "geometry.angel_wings" => Some(include_str!("../resources/models/geometry.angel_wings.json")),
        "geometry.animatronic_wings" => Some(include_str!("../resources/models/geometry.animatronic_wings.json")),
        "geometry.banana_peel" => Some(include_str!("../resources/models/geometry.banana_peel.json")),
        "geometry.millida_angelic_halo" => Some(include_str!("../resources/models/geometry.millida_angelic_halo.json")),
        "geometry.millida_angelic_wings" => Some(include_str!("../resources/models/geometry.millida_angelic_wings.json")),
        "geometry.millida_axolotl_hat" => Some(include_str!("../resources/models/geometry.millida_axolotl_hat.json")),
        "geometry.millida_christmas_tree_hat" => Some(include_str!("../resources/models/geometry.millida_christmas_tree_hat.json")),
        "pet_bunny" => Some(include_str!("../resources/models/pet_bunny.json")),
        "wings" => Some(include_str!("../resources/models/wings.json")),
        "wings_angel" => Some(include_str!("../resources/models/wings_angel.json")),
        _ => Some(include_str!("../resources/models/emote_dab.json")),
    }
}

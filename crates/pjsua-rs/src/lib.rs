mod ffi;

use std::ffi::CStr;

pub fn pjsip_version() -> String {
    unsafe {
        CStr::from_ptr(ffi::pj_get_version())
            .to_string_lossy()
            .into_owned()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn version_is_not_empty() {
        assert!(!pjsip_version().is_empty());
    }
}

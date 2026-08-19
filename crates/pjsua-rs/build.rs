use std::env;
use std::path::PathBuf;

fn main() {
    println!("cargo:rerun-if-changed=wrapper.h");
    println!("cargo:rerun-if-env-changed=PJSIP_ROOT");

    let target_os = env::var("CARGO_CFG_TARGET_OS").unwrap();
    let include_dirs = if target_os == "windows" {
        locate_windows()
    } else {
        locate_unix()
    };

    run_bindgen(&include_dirs);
}

fn locate_windows() -> Vec<PathBuf> {
    let root = env::var("PJSIP_ROOT").expect(
        "PJSIP_ROOT nao definida. Aponte-a para o diretorio do PJSIP compilado \
         (com include/ e lib/).",
    );
    let root = PathBuf::from(root);
    let lib_dir = root.join("lib");

    println!("cargo:rustc-link-search=native={}", lib_dir.display());
    println!("cargo:rustc-link-lib=static=pjproject");

    for lib in [
        "Iphlpapi", "dsound", "dxguid", "netapi32", "mswsock", "ws2_32", "odbc32", "odbccp32",
        "ole32", "user32", "gdi32", "advapi32",
    ] {
        println!("cargo:rustc-link-lib=dylib={lib}");
    }

    vec![root.join("include")]
}

fn locate_unix() -> Vec<PathBuf> {
    if let Ok(lib) = pkg_config::Config::new().probe("libpjproject") {
        return lib.include_paths;
    }

    let root = env::var("PJSIP_ROOT").expect(
        "PJSIP_ROOT nao definida e pkg-config nao achou 'libpjproject'. Exporte \
         PJSIP_ROOT, ou instale um pacote de sistema do PJSIP que registre \
         libpjproject.pc.",
    );
    let root = PathBuf::from(root);
    let lib_dir = root.join("lib");

    println!("cargo:rustc-link-search=native={}", lib_dir.display());
    println!("cargo:rustc-link-lib=static=pjproject");
    for lib in ["ssl", "crypto", "pthread", "m"] {
        println!("cargo:rustc-link-lib=dylib={lib}");
    }

    vec![root.join("include")]
}

fn run_bindgen(include_dirs: &[PathBuf]) {
    let mut builder = bindgen::Builder::default()
        .header("wrapper.h")
        .generate_comments(false)
        .layout_tests(false);

    for dir in include_dirs {
        builder = builder.clang_arg(format!("-I{}", dir.display()));
    }

    let bindings = builder
        .generate()
        .expect("falha ao gerar bindings via bindgen");

    let out_path = PathBuf::from(env::var("OUT_DIR").unwrap());
    bindings
        .write_to_file(out_path.join("bindings.rs"))
        .expect("falha ao escrever bindings.rs");
}

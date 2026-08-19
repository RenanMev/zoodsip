# zoodsip

Softphone SIP nativo (Rust + Tauri v2 + PJSIP). Licença GPL-2.0.

Esqueleto do projeto: a base compila e roda, mas ainda não há lógica SIP —
nem registro, nem chamada, nem callback do PJSUA.

## Estrutura

| Caminho | O quê |
|---|---|
| `src/` | Front-end React (duas janelas: `index.html` e `island.html`) |
| `src/services/` | Contrato `CallService` e suas implementações; única fronteira com o Tauri |
| `src-tauri/` | Host Tauri e os comandos `invoke` |
| `crates/pjsua-rs/` | FFI do PJSIP — o único lugar do workspace onde `unsafe` é permitido |
| `docker/asterisk/` | PBX de teste local |

## Rodando

```sh
pnpm install
pnpm tauri dev
```

Abre a janela principal. Não exige PJSIP nem toolchain nativa — `pjsua-rs` é
dependência opcional do host Tauri, atrás da feature `real-sip`.

Para compilar contra o PJSIP de verdade, o submódulo precisa estar compilado
e `PJSIP_ROOT` apontando para a saída normalizada (com `include/` e `lib/`):

```powershell
git submodule update --init
$env:PJSIP_ROOT = "..."
cargo test -p pjsua-rs
```

Exige Visual Studio Build Tools (C++), LLVM/Clang (`LIBCLANG_PATH` apontando
para `...\LLVM\bin`) e OpenSSL. O PJSIP também exige um
`pjlib/include/pj/config_site.h` dentro do submódulo — vazio já serve.

## Regras estruturais

1. Nenhum `unsafe` fora de `crates/pjsua-rs`.
2. Só `src/services/tauri-call-service.ts` importa `@tauri-apps/*`.
3. `crates/pjsua-rs` não depende de `tauri`.

## PBX de teste

```sh
docker compose -f docker/asterisk/docker-compose.yml up -d
```

Asterisk em `127.0.0.1:5060` (UDP e TCP), ramais **1001** e **1002** (senha
igual ao usuário), RTP em 10000–10020. A extensão **600** é eco, útil para
validar áudio com um softphone só. Configuração deliberadamente insegura —
localhost apenas, nunca exposta.

## Licença

GPL-2.0 — ver [`LICENSE`](LICENSE). O link estático contra o PJSIP é o motivo
dessa escolha.

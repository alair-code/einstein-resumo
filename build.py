#!/usr/bin/env python3
"""Gera a versão de entrega em arquivo único (dist/saude-no-campo.html).

Uso: python3 build.py
A versão gerada abre sozinha (offline), com CSS, JS e logo embutidos.
"""
import base64
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent
DESTINO = RAIZ / 'dist' / 'saude-no-campo.html'


def ler(caminho):
    return (RAIZ / caminho).read_text(encoding='utf-8')


def logo_data_uri():
    dados = (RAIZ / 'img' / 'logo.png').read_bytes()
    return 'data:image/png;base64,' + base64.b64encode(dados).decode('ascii')


def main():
    html = ler('index.html')
    logo = logo_data_uri()

    css = ler('css/style.css')
    html = html.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + css + '\n</style>')
    html = html.replace('<link rel="manifest" href="manifest.json">\n', '')
    html = html.replace('<link rel="icon" href="img/icon-192.png">\n', '')
    html = html.replace('<link rel="apple-touch-icon" href="img/icon-192.png">\n', '')

    def inline_script(m):
        return '<script>\n' + ler(m.group(1)) + '\n</script>'

    html = re.sub(r'<script src="([^"]+)"></script>', inline_script, html)
    html = html.replace('img/logo.png', logo)

    DESTINO.parent.mkdir(parents=True, exist_ok=True)
    DESTINO.write_text(html, encoding='utf-8')
    print('Gerado:', DESTINO, '(%d bytes)' % DESTINO.stat().st_size)


if __name__ == '__main__':
    main()

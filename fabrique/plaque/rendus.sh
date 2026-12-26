#!/bin/bash
# Les six rendus de la plaque, dans out/ : environ 25 minutes sur deux cœurs, sans carte graphique. Ensuite : python3 planche.py ../../src
# Il faut : pip install bpy OpenEXR cairocffi opencv-python-headless pillow
mkdir -p out; R(){ python3 -W ignore scene.py campagne 1.0 "$@" 2>&1 | grep "exr [0-9]\|rror:"; }
R 192 out/ombre2                                  # plaque entière (on en garde les mots) et ombre portée sur le papier
NUIT=1 R 128 out/n_campagne sec                   # la même sur un papier sombre
LIG='                  |                  |                  |                  ' R 192 out/g_vide sec      # la tôle nue
# chaque chiffre à chaque place : début, milieu, fin d'un nombre, ou seul
LIG='0000 0 1111 1 0-0 |2222 2 3333 3 5-8 |4444 4 5555 5 J-0 |6666 6 7777 7 AUJ.' R 128 out/g_a sec
LIG='8888 8 9999 9 J-6 |1111 1 0000 0 8-6 |3333 3 2222 2 AUJ.|5555 5 4444 4 J-9 ' R 128 out/g_b sec
LIG='7777 7 6666 6 3-0 |9999 9 8888 8 J-2 |8888 8 9999 9 4-7 |0000 0 1111 1 J-5 ' R 128 out/g_c sec
LIG='- - - - J- J- J- -|- - J- J- J- J- - -|J- J- J- - - - J- -|- - - J- J- J- - - ' R 128 out/g_t sec

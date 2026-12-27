"""Ajoute deux choses au modèle Kokoro (kokoro-v1.0.onnx) : la sortie « duree » (trames de 600 échantillons par son) et l'entrée « mini » (durée minimale de chaque son), qui impose un vrai silence entre deux mots.
Usage : python3 prep_modele.py kokoro-v1.0.onnx kokoro-v1.0-duree.onnx"""
import sys, onnx
from onnx import helper, TensorProto
m = onnx.load(sys.argv[1]); g = m.graph; i, clip = next((i, n) for i, n in enumerate(g.node) if n.name == '/encoder/Clip'); nom = clip.output[0]
g.input.append(helper.make_tensor_value_info('mini', TensorProto.FLOAT, [1, 'sequence_length']))
clip.output[0] = nom + '_brut'; g.node.insert(i + 1, helper.make_node('Max', [nom + '_brut', 'mini'], [nom], name='duree_mini'))
g.node.append(helper.make_node('Identity', [nom], ['duree'], name='sortie_duree')); g.output.append(helper.make_tensor_value_info('duree', TensorProto.FLOAT, None)); onnx.save(m, sys.argv[2]); print('prêt', nom)

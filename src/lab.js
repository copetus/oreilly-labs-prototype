export const initialFiles = {
  'explore.py': `import tensorflow as tf\nimport numpy as np\n\n# Build a neural network for light and dark colors.\n# Three inputs: red, green, and blue.\nmodel = tf.keras.models.Sequential([\n    tf.keras.layers.Input(shape=(3,)),\n    tf.keras.layers.Dense(3, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])\n\n# Inspect the layers and their trainable parameters.\nmodel.summary()\n`,
  'README.md': `# TensorFlow lab\n\nLearn to declare a simple neural network.\n\n1. Explore the network architecture.\n2. Declare weights and biases with Keras.\n3. Inspect your model.\n\nRun: python explore.py\n\nThis prototype simulates Python output.\nIt does not execute Python or install packages.\n`,
  'requirements.txt': 'tensorflow==2.15.0\nnumpy==1.26.4\n'
};
export const snippet = `model = tf.keras.models.Sequential([\n    tf.keras.layers.Input(shape=(3,)),\n    tf.keras.layers.Dense(3, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])`;
export function inspectModel(code) {
  const dense = [...code.matchAll(/(?:tf\.keras\.layers\.)?Dense\(\s*(\d+)\s*,\s*activation\s*=\s*['"](\w+)['"]/g)];
  if (!code.includes('Sequential') || dense.length !== 2 || +dense[0][1] !== 3 || dense[0][2] !== 'relu' || +dense[1][1] !== 1 || dense[1][2] !== 'sigmoid') return {ok:false, output:'Validation: expected a Sequential model with Dense(3, activation="relu") and Dense(1, activation="sigmoid").\nUse “Copy to Editor” in step 2 to restore the example.'};
  return {ok:true, output:'Model: "sequential"\n┏━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━┓\n┃ Layer (type)         ┃ Output shape     ┃ Param #    ┃\n┡━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━┩\n│ dense (Dense)        │ (None, 3)        │         12 │\n│ dense_1 (Dense)      │ (None, 1)        │          4 │\n└──────────────────────┴──────────────────┴────────────┘\n Total params: 16\n Trainable params: 16\n Non-trainable params: 0\n\n✓ Model architecture validated.\nSimulated output · no Python was executed.'};
}
export function execute(command, files) {
  const cmd = command.trim();
  if (cmd === 'help') return {output:'Available commands\n  ls                    List lab files\n  cat <filename>        Read a file\n  pwd                   Show working directory\n  python <filename>     Validate the sample Keras architecture\n  clear                 Clear terminal\n  help                  Show this help\n\nThis is a simulated terminal. Commands do not run on a server.'};
  if (cmd === 'ls') return {output:Object.keys(files).join('   ')};
  if (cmd === 'pwd') return {output:'/home/learner/tensorflow-lab'};
  if (cmd === 'clear') return {clear:true};
  if (cmd.startsWith('cat ')) {const name=cmd.slice(4).trim(); return {output:files[name] ?? `cat: ${name}: No such file`};}
  if (/^python3?\s+/.test(cmd)) { const name=cmd.replace(/^python3?\s+/, ''); if (!(name in files)) return {output:`python: cannot open file '${name}': No such file`}; return inspectModel(files[name]); }
  return {output:cmd ? `bash: ${cmd}: command unavailable in this prototype. Type help for supported commands.` : ''};
}

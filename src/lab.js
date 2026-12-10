export const initialFiles = {
  'explore.py': `import tensorflow as tf\nimport numpy as np\n\n# Build a neural network for light and dark colors.\n# Three inputs: red, green, and blue.\nmodel = tf.keras.models.Sequential([\n    tf.keras.layers.Input(shape=(3,)),\n    tf.keras.layers.Dense(3, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])\n\n# Inspect the layers and their trainable parameters.\nmodel.summary()\n`,
  'README.md': `# TensorFlow lab\n\nRun a ready-made neural network. No code editing is needed.\n\n1. Check Python and read the lab files.\n2. Check TensorFlow and run the model.\n3. Use Python to check the parameter counts.\n\nRun: python explore.py\n`,
  'requirements.txt': 'tensorflow==2.15.0\nnumpy==1.26.4\n'
};
export const snippet = `model = tf.keras.models.Sequential([\n    tf.keras.layers.Input(shape=(3,)),\n    tf.keras.layers.Dense(3, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])`;
export function inspectModel(code) {
  const dense = [...code.matchAll(/(?:tf\.keras\.layers\.)?Dense\(\s*(\d+)\s*,\s*activation\s*=\s*['"](\w+)['"]/g)];
  if (!code.includes('Sequential') || dense.length !== 2 || +dense[0][1] !== 3 || dense[0][2] !== 'relu' || +dense[1][1] !== 1 || dense[1][2] !== 'sigmoid') return {ok:false, output:'Validation: expected a Sequential model with Dense(3, activation="relu") and Dense(1, activation="sigmoid").\nUse “Copy to Editor” in step 2 to restore the example, then run python explore.py again.'};
  return {ok:true, kind:'success', output:'Model: "sequential"\n┏━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━┓\n┃ Layer (type)         ┃ Output shape     ┃ Param #    ┃\n┡━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━┩\n│ dense (Dense)        │ (None, 3)        │         12 │\n│ dense_1 (Dense)      │ (None, 1)        │          4 │\n└──────────────────────┴──────────────────┴────────────┘\n Total params: 16\n Trainable params: 16\n Non-trainable params: 0\n\n✓ Model architecture validated.'};
}
// These are explicit local fixtures, not an interpreter or package installation.
const inlineResults = new Map([
  ['import tensorflow as tf; print(tf.__version__)', '2.15.0'],
  ['print(3 * 3 + 3)', '12'],
  ['print(3 * 1 + 1)', '4'],
  ['print(12 + 4)', '16']
]);
export function execute(command, files) {
  const cmd = command.trim();
  if (cmd === 'help') return {ok:true,output:'Available commands\n  python --version      Show the Python version\n  ls                    List lab files\n  cat <filename>        Read a file\n  pwd                   Show working directory\n  python <filename>     Check the sample Keras model\n  python -c "..."       Run an inline example from the lesson\n  clear                 Clear terminal\n  help                  Show this help\n\nThis is a simulated terminal. Commands do not run on a server.'};
  if (cmd === 'ls') return {ok:true,output:Object.keys(files).join('   ')};
  if (cmd === 'pwd') return {ok:true,output:'/home/learner/tensorflow-lab'};
  if (cmd === 'clear') return {ok:true,clear:true};
  if (cmd.startsWith('cat ')) {
    const name=cmd.slice(4).trim();
    return name in files ? {ok:true,output:files[name]} : {ok:false,output:`cat: ${name}: No such file`};
  }
  if (/^python3? --version$/.test(cmd)) return {ok:true,output:'Python 3.11.8'};
  const inline = cmd.match(/^python3? -c (["'])(.*)\1$/);
  if (inline) {
    return inlineResults.has(inline[2])
      ? {ok:true,output:inlineResults.get(inline[2])}
      : {ok:false,output:'python: this inline command is not available in the lab. Use one of the examples in the instructions.'};
  }
  if (/^python3?\s+/.test(cmd)) {
    const name=cmd.replace(/^python3?\s+/, '');
    if (!(name in files)) return {ok:false,output:`python: cannot open file '${name}': No such file`};
    return inspectModel(files[name]);
  }
  return {ok:false,output:cmd ? `bash: ${cmd}: command unavailable in this prototype. Type help for supported commands.` : ''};
}

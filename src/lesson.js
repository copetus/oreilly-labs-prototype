import {snippet} from './lab.js?v=0.3.0';

export const lessonVersion = 'simple-commands-v1';
const modelSource = `import tensorflow as tf\n\n${snippet}\n\nmodel.summary()\n`;
export const lessonSteps = [
  {
    title:'Explore the lab files', diagram:true,
    required:['python --version','ls','cat README.md'],
    blocks:[
      {type:'paragraph',text:'This lab uses a ready-made neural network. You only need to run the commands shown in each step.'},
      {type:'paragraph',text:'Check the Python version:'},
      {type:'command',command:'python --version'},
      {type:'paragraph',text:'List the files in this lab:'},
      {type:'command',command:'ls'},
      {type:'paragraph',text:'Read the short lab guide:'},
      {type:'command',command:'cat README.md'}
    ]
  },
  {
    title:'Run the ready-made model',
    required:['python -c "import tensorflow as tf; print(tf.__version__)"','python explore.py'],
    blocks:[
      {type:'paragraph',text:'The model is already written. It takes three color values and uses two Dense layers. You do not need to edit the code.'},
      {type:'paragraph',text:'Check that TensorFlow is available:'},
      {type:'command',command:'python -c "import tensorflow as tf; print(tf.__version__)"'},
      {type:'paragraph',text:'Run the model to see its layers and parameter counts:'},
      {type:'command',command:'python explore.py'},
      {type:'paragraph',text:'If you changed the model, copy this example back to the editor and run it again:'},
      {type:'code',language:'python',code:modelSource,editorFile:'explore.py'}
    ]
  },
  {
    title:'Check the parameter counts',
    required:['python -c "print(3 * 3 + 3)"','python -c "print(3 * 1 + 1)"','python -c "print(12 + 4)"'],
    blocks:[
      {type:'paragraph',text:'Use Python as a calculator to check the numbers from the model. Run all three commands to finish.'},
      {type:'paragraph',text:'The hidden layer has nine weights and three biases:'},
      {type:'command',command:'python -c "print(3 * 3 + 3)"'},
      {type:'paragraph',text:'The output layer has three weights and one bias:'},
      {type:'command',command:'python -c "print(3 * 1 + 1)"'},
      {type:'paragraph',text:'Add both counts to get the total number of parameters:'},
      {type:'command',command:'python -c "print(12 + 4)"'}
    ]
  }
];

export const normalizeCommand = command => command.trim().replace(/^python3(?=\s)/,'python');
export function restoreProgress(saved) {
  return lessonSteps.map((step,index) => step.required.filter(command => Array.isArray(saved?.[index]) && saved[index].includes(command)));
}
export function recordCommand(progress, stepIndex, command, ok) {
  const next = restoreProgress(progress), normalized = normalizeCommand(command);
  if (lessonSteps[stepIndex]?.required.includes(normalized)) {
    next[stepIndex] = next[stepIndex].filter(item => item !== normalized);
    if (ok) next[stepIndex].push(normalized);
  }
  return next;
}
export function invalidateModelProgress(progress) {
  return restoreProgress(progress).map(commands => commands.filter(command => command !== 'python explore.py'));
}
export function isStepComplete(progress, stepIndex) {
  return lessonSteps[stepIndex].required.every(command => progress[stepIndex]?.includes(command));
}
export const isLabComplete = progress => lessonSteps.every((_,index) => isStepComplete(progress,index));

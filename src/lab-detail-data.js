import {catalogItems} from './catalog-data.js?v=0.4.189';
import {lessonSteps} from './lesson.js?v=0.3.0';
export const labDetails = {
  tensorflow: {
    overview:[
      'Explore a simple neural network in TensorFlow. Run a ready-made model that takes three color values and uses two Dense layers, then inspect its layers and parameter counts.',
      'You’ll check the lab files, run the model, and use Python to calculate the number of weights and biases. Each step provides the commands to run, so you can focus on understanding the results.'
    ],
    topics:['Python','TensorFlow','Neural networks'],steps:lessonSteps.map(step=>step.title),startHref:'./index.html',duration:'10 minutes'
  },
  'python-csv-summary': {
    overview:[
      'Turn a small sales CSV into a useful summary with Python. Read rows with csv.DictReader, group the records by product, and calculate the total sales for each product.',
      'Inspect the supplied data, run a starter script, and write the totals to a new CSV file. Compare the output with the sample records to check your calculations.'
    ],
    topics:['Python','CSV','Data processing'],steps:['Inspect the sales CSV','Calculate totals by product','Write and check the summary CSV'],duration:'10 minutes'
  },
  'python-pytest-validation': {
    overview:[
      'Practice testing a small Python input validator with pytest. Run the prepared tests, read the failure output, and identify how the validator handles empty input.',
      'Update the validation function to handle the missing case, then rerun the test suite. Check both valid and invalid inputs to confirm the fix preserves the expected behavior.'
    ],
    topics:['Python','Testing','pytest'],steps:['Run the prepared test suite','Handle empty input','Verify valid and invalid cases'],duration:'10 minutes'
  }
};
export function getLabDetail(id='tensorflow') {
  const detail=labDetails[id]?id:'tensorflow';
  return {...catalogItems.find(item=>item.id===detail),...labDetails[detail]};
}

export function labTopicHref(detail,topic) {
  const topicId=topic.toLowerCase().replaceAll(' ','-');
  return `./listing.html?${new URLSearchParams({type:detail.type,topic:topicId})}`;
}

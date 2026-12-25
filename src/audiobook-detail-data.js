// Editorial and audience fixtures for the prototype; reader counts are not live analytics.
// Martin Kleppmann biography source: https://martin.kleppmann.com/
export function getAudiobookDetailMetadata(book,topicId){
  if(book.id==='audio-designing-data-intensive')return {
    difficulty:'Intermediate',
    readerCount:12840,
    authorBio:'Martin Kleppmann is an Associate Professor at the University of Cambridge. His work explores databases, local-first collaboration software, and distributed systems. He previously worked as a software engineer and startup founder.',
  };
  return {
    difficulty:'Beginner',
    readerCount:topicId?1840:12840,
    authorBio:`${book.author} introduces the ideas in ${book.title} through clear explanations and practical examples.`,
  };
}

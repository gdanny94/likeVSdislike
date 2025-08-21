function likeOrDislike(buttons) {
  //given list of btn inputs in array 
  //return final state like, dislike, nothing 
  // [Dislike] => Dislike
  // [Dislike, Like] => Like
  // [Like, Like] => Nothing
    
  return buttons.reduce( (state,button) => button === state ? Nothing : button, Nothing )
}

console.log(likeOrDislike(['Dislike']))// Dislike
console.log(likeOrDislike(['Like']))// Like
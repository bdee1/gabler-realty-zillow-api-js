
const zillowURL = 'https://www.zillow.com/webservice/ProReviews.htm?zws-id=X1-ZWz18sbviwynt7_7aoby&email=judi@gablerrealtyny.com&output=json&count=10';

const arAgents = [
    'Christie@GablerRealtyNY.com',
    'John@GablerRealtyNY.com',
    'Dania@GablerRealtyNY.com',
    'Jessica@GablerRealtyNY.com',
    'judi@gablerrealtyny.com',
    'housesbymaggie@gmail.com',
    'Gary@GablerRealtyNY.com'
]

//initialize the reviews array as an empty array
arReviews = [];


/**************************************************************
 * Generic function to get and return reviews using async/await
 **************************************************************/
const getZillowReviews = async (agentEmail) => {
     //console.log('getting reviews for ', agentEmail);
     const url = 'https://www.zillow.com/webservice/ProReviews.htm?zws-id=X1-ZWz18sbviwynt7_7aoby&email=' + agentEmail + '&output=json&count=10';
     const request = await fetch(url);
     const responseData = await request.json();

     let retVal = [];
     if (responseData.message.code == "0") {
          retVal = responseData.response.results.proReviews.review;
     }

     return retVal;
}


/**************************************************************
 * The main function to loop over agents and hit the API for each
 **************************************************************/
const getAllAgents = async () => {
	/**********************************************
	 * Loop over the agents array
	 * Hit the API to get results for each agent
	 **********************************************/
	for(let i = 0; i < arAgents.length; i++) {
	    //console.log('agent email: ', arAgents[i]);
	    // call the function to hit the API
	    await getZillowReviews( arAgents[i] ).then(reviewData => {
			console.log('reviews for ' + arAgents[i], reviewData);
	        arReviews.push(...reviewData);
	    });
	
	}
	
	console.log('arReviews LENGTH:', arReviews);
	console.log('arReviews Shuffled:', shuffleArray(arReviews));
	console.log('arReviews Shuffled AGain:', shuffleArray(arReviews));
	
}



/************************
Call the main function 
*************************/
getAllAgents();

arTEST = [1,2,3,4,5,6];
console.log('TEST ARRAY------->', arTEST);
shuffleArray(arTEST);
console.log('TEST ARRAY------->', arTEST);

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}


/***************************************
 * error handling function for the fetch
 ***************************************/
/*function handleErrors(response) {
     if (!response.ok) {
          throw Error(response.statusText);
     }
     return response;
}*/


/************************************
 * hit the api using standard fetch
 *************************************/
/*
const fetchPromise = fetch("https://www.zillow.com/webservice/ProReviews.htm?zws-id=X1-ZWz18sbviwynt7_7aoby&email=judi@gablerrealtyny.com&output=json&count=10");
fetchPromise
.then(handleErrors)
.then(response => {
     return response.json();
}).then(zillowResponse => {
     const reviews = zillowResponse.response.results.proReviews.review;
     // can we get the next batch of reviews here (for the next agent)?


}).catch( error => {
     console.log('Error Occurred: ', error);
});
*/


/*
// call the function
getZillowReviews('judi@gablerrealtyny.com').then(reviewData => {
    //append the reviews from this API call to the main array (arReviews)
    arReviews.push.apply(arReviews, reviewData);

    //document.getElementById("zReviewContainer").innerText = reviewData[0].description;
    console.log('reviewData:', reviewData);
    console.log('arReviews:', arReviews);
});
*/
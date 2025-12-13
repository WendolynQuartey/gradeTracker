// The provided course information.
const CourseInfo = {
  id: 451,
  name: "Introduction to JavaScript"
};

// The provided assignment group.
const AssignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};

// The provided learner submission data.
const LearnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47
    }
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150
    }
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400
    }
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39
    }
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140
    }
  }
];

function getLearnerData(course, ag, submissions) {
  // here, we would process this data to achieve the desired result.
  const result = []
  for(let i = 0; i < submissions.length; i++){

  }

  return result;
}

const result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);

// console.log(result);


// function calculateAverage(){
//   let totalScoreEarned = 0;
//   let totalScorePossible = 0;
//   for(let i = 0; i < LearnerSubmissions.length; i++){
//     for(let x = 0; x < AssignmentGroup.assignments[i].length; x++){
//     // console.log("Submission Date: ", LearnerSubmissions[i].submission.submitted_at)
//     // console.log("Learner Assignment Id: ", LearnerSubmissions[i].assignment_id);
//     console.log("Assignment Id: ", AssignmentGroup.assignments[x].id);
//     // if(LearnerSubmissions[i].assignment_id === AssignmentGroup[x].assignments.id){
//     //   totalScoreEarned += LearnerSubmissions[i].submission.score;
//     //   console.log("totalScoreEarned: ", totalScoreEarned);
//     //   totalScorePossible += AssignmentGroup[x].assignments.points_possible;
//     //   console.log("totalScorePossible: ", totalScorePossible);
//     // }
    
//     // if (LearnerSubmissions[i].submission.submitted_at > ){

//     // }
//     }
//   }
// }

// console.log(calculateAverage());

// Function Description
// // while i  is less than the length of studentArray, get the value of the learner's id at i



function getLeanerId(studentArray){
  let currentId = 0;
  for (let i = 0; i < studentArray.length; i++){
    currentId = studentArray[i].learner_id;
  }
  
}

console.log(getLeanerId(LearnerSubmissions));
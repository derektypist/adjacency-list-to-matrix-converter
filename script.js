function adjacencyListToMatrix(graphObj) {
  let adj = [];
  let matrix = Array(Object.keys(graphObj).length).fill(0).map(() => Array(Object.keys(graphObj).length).fill(0));
  for (let c of Object.values(graphObj)) {
    adj.push(c);
  }

  for (let i=0;i<Object.keys(graphObj).length;i++) {
    for (let j of adj[i]) {
      matrix[i][j] = 1;
    }
  }
  
  for (let row=0;row<Object.keys(graphObj).length;row++) {
    console.log(matrix[row])
  }
  return matrix;
}

adjacencyListToMatrix({0: [1, 2], 1: [2], 2: [0, 3], 3: [2]});
adjacencyListToMatrix({0: [1], 1: [0]});
adjacencyListToMatrix({0: [], 1: [], 2: []});

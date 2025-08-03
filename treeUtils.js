import { BinaryTreeNode } from "./BinaryTreeNode.js";

export const DEFAULT_CONFIG = {
    redius : 20,
    nodeWidthSpacing: 105,
    nodeHeightSpacing: 100,
    fontSize:15
}


export function getRequiredHeightAndWidth(root) {
    const heightOfTree = root.getHeight();
    const widthOfTree = Math.pow(2,heightOfTree -1);


    const requoredCanvasHeight = heightOfTree * DEFAULT_CONFIG.nodeHeightSpacing;
    const requiredCanvasWidth = widthOfTree * DEFAULT_CONFIG.nodeWidthSpacing;


    return {
        requoredCanvasHeight,
        requiredCanvasWidth
    }


}


export function drawNode(value, canvasElement, xPos, yPos) {
    
    const context = canvasElement.getContext('2d');

    //draw circle
    context.beginPath();
    context.arc(xPos, yPos, DEFAULT_CONFIG.redius, 0, Math.PI * 2 , false) ;
    context.fillStyle = 'lightsalmon';
    context.fill();


    // draw circle border
    context.beginPath();
    context.arc(xPos, yPos, DEFAULT_CONFIG.redius, 0, Math.PI * 2 , false);
    context.strokeStyle = 'brown';
    context.stroke();


    //write value in the circle
    context.font = `${DEFAULT_CONFIG.fontSize}pt serif`;
    context.fillStyle = 'black';
    context.textAlign = 'center';
    context.fillText(value, xPos, yPos + DEFAULT_CONFIG.fontSize/2);

}

export function connectEdges(canvasElement , ParentCords, ChildCoords) {    

    const {px, py} = ParentCords;
    const {cx, cy} = ChildCoords;


    const xHalf = (px + cx) / 2;
    const yHalf = (py + cy) / 2;

    const controlPoint1 = {
        x: xHalf,
        y: yHalf
    };

    const controlPoint2 = {
        x: cx,
        y: yHalf
    };

    const context = canvasElement.getContext('2d');

    // draw edge from parent to child
    context.beginPath();
    context.moveTo(px, py);
    context.bezierCurveTo(controlPoint1.x, controlPoint1.y, controlPoint2.x, controlPoint2.y, cx, cy);
    context.strokeStyle = 'brown';
    context.lineWidth = 2;
    context.stroke();
}


export function treeConstructor(input){
    input = parseInput(input);

    // console.log(input);

    const queue = [];

    let idx = 0;
    const root = new BinaryTreeNode(input[idx++]);

    queue.push(root);

    while(queue.length > 0  && idx < input.length) {
        
        const currentNode = queue.shift();

        if (idx < input.length) {
            if (input[idx] !== null) {
                const leftNode = new BinaryTreeNode(input[idx]);
                currentNode.setLeft(leftNode);
                queue.push(leftNode);
            }
            idx++;
        }

        // Right child
        if (idx < input.length) {
            if (input[idx] !== null) {
                const rightNode = new BinaryTreeNode(input[idx]);
                currentNode.setRight(rightNode);
                queue.push(rightNode);
            }
            idx++;
        }

    }


    return root;
    
}


function parseInput(input) {
    let parsedInput  = '';
    for(let i = 0; i < input.length; i++) {
        const ch = input.charAt(i);
        if(ch !== ' ') parsedInput += ch;
    }

    return parsedInput.split(',').map(elem => {
        if(elem === 'null') return null;
        else return elem;
    });
}
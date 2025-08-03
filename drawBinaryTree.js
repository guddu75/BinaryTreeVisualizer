import {BinaryTreeNode} from  './BinaryTreeNode.js';

import {DEFAULT_CONFIG, getRequiredHeightAndWidth , drawNode , connectEdges , treeConstructor} from './treeUtils.js'

const canvas = document.querySelector('canvas');

function drawBinaryTree(root, canvasElement) {
    const maxWidth = window.innerWidth;
    const maxHeight = window.innerHeight;

    canvasElement.width = maxWidth;
    canvasElement.height = maxHeight;


    const {
        requoredCanvasHeight,
        requiredCanvasWidth
    } = getRequiredHeightAndWidth(root);


    const windowCentre = maxWidth / 2;
    const requiredWithCentre = requiredCanvasWidth / 2;


    const xStart = windowCentre - requiredWithCentre;
    const xEnd = windowCentre + requiredWithCentre;

    const horizontalConfig = { xStart , xEnd };


    drawTree(root , canvasElement , 0.5 , horizontalConfig);




}



function drawTree(node , canvasElement , currentLine , horizontalConfig) {
    const {xStart , xEnd} = horizontalConfig;

    const xPos = (xStart + xEnd) / 2;
    const ypos = currentLine * DEFAULT_CONFIG.nodeHeightSpacing;

    drawNode(node.value, canvasElement , xPos, ypos);


    if(node.left !== null) {
        const leftHorizontalConfig = { xStart , xEnd : xPos };
        drawTree(node.left, canvasElement, currentLine + 1, leftHorizontalConfig);

        connectEdges(canvasElement , 
            {
                px : xPos ,
                py : ypos + DEFAULT_CONFIG.redius
            },
            {
                cx : (xStart + xPos)/2,
                cy : ((currentLine+1) * DEFAULT_CONFIG.nodeHeightSpacing) - DEFAULT_CONFIG.redius
            }
        )
    }

    if(node.right !== null){
        const rightHorizontalConfig = { xStart : xPos, xEnd };
        drawTree(node.right, canvasElement, currentLine + 1, rightHorizontalConfig);

        connectEdges(canvasElement , 
            {
                px : xPos ,
                py : ypos + DEFAULT_CONFIG.redius
            },
            {
                cx : (xEnd + xPos)/2,
                cy : ((currentLine+1) * DEFAULT_CONFIG.nodeHeightSpacing) - DEFAULT_CONFIG.redius
            }
        )
    }
}
// drawBinaryTree(root, canvas);


let prevValue = ''

function init(value) {

    prevValue = value;

    clearCanvas();

   const root =  treeConstructor(value);


   drawBinaryTree(root, canvas);

}


function clearCanvas() {
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
}



const textArea = document.querySelector('textarea');
const applyBtn = document.querySelector('.applybtn');
const clearBtn = document.querySelector('.clearbtn');

applyBtn.addEventListener('click', () => {
    if(textArea.value === '')  return;
    init(textArea.value);
});


clearBtn.addEventListener('click', () => {
    textarea.value = '';
    clearCanvas()
})


window.addEventListener('resize', () => init(prevValue))




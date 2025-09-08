import styled from "styled-components";


export const Background = styled.div`

min-height: 100vh;
width: 100vw;
z-index: 999;
background-color: rgba(0,0,0, 0.7);
position: absolute;
display: flex;
align-items: center;
justify-content: center;
@media (max-width:600px){
  min-height: 100vh;
width: 100vw;
z-index: 999;
background-color: rgba(0,0,0, 0.7);
position: absolute;
display: flex;
align-items: center;
justify-content: center;
}
`
export const Container = styled.div`
display: flex;
background: #000;
width: 50%;
height: 60%;
justify-content:center;
align-items:center;
position: fixed;
padding: 3.125rem;
max-width: 75rem;
border-radius:1rem;

@media (max-width:600px){
max-width: 200px;
height: 200px;
padding: 20px;
max-width: 600px;
border-radius: 20px;

}

iframe{
border: none;
 width: 100%;
height: 100%; 
display: flex;

@media (max-width:600px){
  display: flex;
   width: 400px;
height: 200px; 
padding: 20px;
}
}
`


export const CloseButton = styled.button`
 display: flex;
 position: fixed;
 top: 22%;
 right: 28%;
  background: #000000ff;
  border: red;
  font-size: 3.5rem;
  cursor: pointer;
  color: #fff; /* Default color */
  width: 2rem;
  height: 2.5rem;
  border-radius:20%;
  text-align: center;
  font-weight:500;

@media (max-width:600px){
  display: flex;
 position: fixed;
left: 23%;
top:12%;
 border: red;
  font-size: 1.5rem;
}
  AiFillCloseCircle{
    width: 100%;
    height: 100%;
  }
 
  &:hover {
    color: #ff0000ff; 
 
  height: 2.5rem;/* Darker on hover */  
  } 
`



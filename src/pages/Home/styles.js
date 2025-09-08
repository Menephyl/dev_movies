import styled, { keyframes } from 'styled-components'


// ( max-height:400px) responsivo ao mudar  altura 


const scale = keyframes`
from{
   transform: scale(0);
}to{
   transform: scale(1);
}
`
export const Background = styled.div`

background-image: url(${props => props.img});
min-height: 100vh;
background-position: center;
background-size:cover;
display: flex;
align-items: center;
justify-content: center;

@media (max-width:600px ) {
  background-image: url(${props => props.img});
height: 100%;
background-position: center;
background-size:cover;
display: flex;
align-items: center;
justify-content: center;

}
&::before{  // efeito meio escuro, muito massa !!!
    content:'';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 110%;
    background-color: rgb(0, 0, 0, 0.5);

    @media (max-width:600px) {
       position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 110%;
    background-color: rgb(0, 0, 0, 0.5);
    }
}

`
export const Container = styled.div`
display: flex;
flex-direction: row;
justify-content: space-around;
align-items: center;
@media (max-width:600px) {
   display: flex;
   flex-direction:column-reverse;
   justify-content: space-around;
   align-items: center;
   margin-left: 200px;
}
`

export const Info = styled.div`
 z-index: 2;
 padding: 1.25rem;
 width: 50%;
 @media (max-width:600px) {
   padding: 5px;
   width: 100%;
   margin-right:2.2rem;


 }
 h1{
    font-size: 5rem;
    text-align: center;
    font-weight: 700;
    color: #ffffff;
    
@media (max-width:600px) {
   display: flex;
   left: 5rem;
   position: absolute;
   font-size:1.5rem;
   margin-bottom:2rem;
   padding: 5px;
   width: 100%;

 }
 }
 p{
    font-size: 1.2rem;
    font-weight: 500;
    color: #fff;
    margin-top: 1.8rem;
    margin-bottom:1.5rem;
    
 @media (max-width:600px) { 
   justify-content: flex-start;
   align-content:center;
   text-align: justify;
    background-color: black;
   width: 90vw;
  font-size:12px;
  font-weight:400;
  margin-top:2rem;
  margin-bottom:10px;
  margin-right:100px;
  padding: 5px;
   animation: ${scale} 0.7s linear;
    font-style:italic;
 }
 }

 `
export const Poster = styled.div`
margin-top:5rem;
 z-index: 98;


 img{
    width: 25rem;
    border-radius:1.5rem;
    z-index: 2;
    animation: ${scale} 0.5s linear;


@media (max-width:600px) {
   width: 16rem;
   padding: 10px;
   border-radius:1.5rem;
    margin-top:8rem;
    z-index: 2;
    animation: ${scale} 0.5s linear;
 }

 }

 @media (max-width:600px) {
   display: flex;
   justify-content: center;
   align-items: center;
  z-index: 98;
   width: 100%;
   margin-right:12.5rem;

   

 }
 `

export const ContainerButtons = styled.div`
 display:flex;
gap: 1.2rem;


 @media (max-width:600px){
   display: flex;
   justify-content: center;
   align-items: center;
   gap: 5px;
   margin-right:12.5rem;

 }
 
 `
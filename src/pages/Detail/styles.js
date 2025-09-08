import styled, { keyframes } from "styled-components"

const scale = keyframes`
from{
   transform: scale(0);
}to{
   transform: scale(1);
}
`
export const Background = styled.div`
background-image:url(${(props) => props.image});
height: 50vh;
background-position:center;
background-size:cover;
background-repeat: no-repeat ;
position: relative;


&::before{
content:'';
position: absolute;
top: 0;
left: 0;
width: 100%;
height: 100%;
background-color: rgba(0,0,0,0.5);

 @media (max-width:600px) {
       position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 110%;
    background-color: rgb(0, 0, 0, 0.5);
    }
}
&::after{
   content:'';
position: absolute;
bottom: 0;
left: 0;
width: 100%;
height: 4rem;
background-color: rgba(0, 0, 0, 0.25);     
background-image:linear-gradient(to top,#000, rgba(0,0,0,0));


}

`

export const Container = styled.div`
display: flex;
justify-content: flex-start;
align-items: flex-start;
height: 100%;
max-width: 93.75rem;
margin-top:-8.25rem;

@media (max-width:600px) {
   display: flex;
   flex-direction:column;
   justify-content: space-around;
   align-items: center;
   
}

`

export const Cover = styled.div`
padding: 1.25rem;
display: flex;
align-items: center;
height: 100%;
z-index: 99;


@media (max-width:600px) {
   width: 16rem;
   padding: 10px;
   border-radius:1.5rem;
    z-index: 2;
    animation: ${scale} 0.5s linear;
 }
img{
   width: 25.25rem;
   border-radius:2rem;
   box-shadow:rgb(100 100 111/ 20%) 0 7px 29px 0;
   animation: ${scale} 0.5s linear;

   @media (max-width:600px) {

   width: 16rem;
   padding: 10px;
   border-radius:1.5rem;
   margin-top:-8em;
    z-index: 2;
    animation: ${scale} 0.5s linear;
 }
}
`

export const Info = styled.div`
padding: 1.2rem;
width: 50%;
z-index: 99;
display: flex;
align-items: flex-start;
flex-direction: column;

 @media (max-width:600px) {
    align-items: center;
    width: 100%;
    margin-right:2.2rem;
    padding: 5px;
   gap:1rem;

 }
h2{
font-size: 3.2rem;
font-weight: 700;
color:#fff;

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
   font-weight:700;
   color: #fff;
   margin-top: 1.2rem;
   margin-bottom:1.8rem;

 @media (max-width:600px) { 
    display: flex;
    background-color: black;
   left: 10%;
   width: 90vw;
   margin-left:2rem;
   text-align: justify;
  font-size:10px;
  font-weight:400;
  padding: 5px;
   animation: ${scale} 0.7s linear;
    font-style:italic;
 }

}
`

export const ContainerMovies = styled.div`
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
padding: 1.3rem;
width: 100%;

@media (max-width:600px){

}
div{
   display: flex;
   flex-direction:column;
   min-width: 30rem;
   max-width: 62.5rem;
   width: 100%;
   height: 100%;
   margin: 3rem 0 ;

   @media (max-width:600px){
      display: flex;
      margin: 10px;
width: 100px;
}
@media (max-width:600px){
background-color: red;
}
}
h4{
   color: #ffff;
   font-size:1.2rem;
   font-weight:700;
padding: 1rem;
}

iframe{
border: none;
  min-width: 30rem;
  min-height:30rem;
}
`
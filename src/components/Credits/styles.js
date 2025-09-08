import styled from "styled-components";



export const Title = styled.h4`
color: #fff;
font-size: 28px;
font-weight:700;


@media (max-width:600px){
    display: flex;
    left: 0;
    margin-right:15rem;
    font-size: 15px;
}
`
export const Container = styled.div`
display: flex;
margin-top:1.8rem;
gap: 0.6rem;

@media (max-width:600px){
display: flex;
margin-top:20px;
gap: 20px;
margin-bottom:-6rem;
margin-left:080px;
}

div{
display: flex;
flex-direction:column;
   @media (max-width:600px){
      display: flex;
      margin: 10px;
      padding: 5px;
width: 50px;
}

}


p{
color: #fff;
@media (max-width:600px) { 
background-color: black;
   left: 10px;
   margin-left:2rem;
   text-align: justify;
  font-size:10px;
  font-weight:400;
  padding: 5px;
    font-style:italic;
 }
}

img{
    height: 12.5rem;

@media (max-width:600px){
    height: 80px;
    width: 80px;
    margin-right:-12rem;
}


}
`



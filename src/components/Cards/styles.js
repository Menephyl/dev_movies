import styled from "styled-components";

export const Container = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
gap: 10px;
 margin-bottom:10px;

img{
  width: 18.75rem;
  height:100%;
border-radius: 1.875rem;

@media (max-width:600px){
  width: 7rem;
  height: 12rem;
  border-radius:1rem;
}
}
h3{
color: #ffffff;
margin-top: 0.938rem;
@media (max-width:600px){
  margin-top:0.2rem;
  font-size:0.7rem;
}
}

`

export const Cards = styled.div`
  width: 10rem;
  flex: 50px 0 auto;


`;
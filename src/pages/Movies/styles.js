import styled from "styled-components";




export const Background = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
 
`;

export const Container = styled.div`
     display: flex;
    flex-direction: column;
    position: relative;
    width: 100vw;
    max-width: 80rem;
    padding: 3rem 1rem;
    top: 3rem;
    left: 0;
    align-items: center;
    justify-content: flex-start; /* Alinha os itens ao topo */
    gap: 1rem;
 

 @media (max-width:600px){
    display: flex;
    position: relative;
    gap: 5px;
  margin-left:9.5rem;
  align-items: center;
  justify-content: center;

 }
`;



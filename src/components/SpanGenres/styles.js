import styled from "styled-components";


export const Container = styled.div`
display: flex;
margin-top:2.1rem;
gap: 0.625rem;

@media (max-width:600px){
display: flex;
margin-top:3rem;
margin-left: 3rem;
gap: 10px;

}

span{
    padding: 0.2rem 0.8rem;
    border: 2px solid #FFF;
    border-radius:1.5rem;
    font-size: 1rem;
    font-weight: 600;
    background:#0f0f0f;
    color: #ffff;
    display: flex;
    align-items: center;
    justify-content: center;
    
@media (max-width:600){
font-size:10px;
}
}

`
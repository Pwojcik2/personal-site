import styled, { keyframes } from "styled-components";

const generateRandomFloat = () => {
  const randomX1 = Math.random() * 200 - 100;
  const randomY1 = Math.random() * 200 - 100;
  const randomX2 = Math.random() * 200 - 100;
  const randomY2 = Math.random() * 200 - 100;
  const randomScale1 = 0.8 + Math.random() * 0.7;
  const randomScale2 = 0.8 + Math.random() * 0.7;

  return keyframes`
    0%, 100% {
      transform: translate(0, 0) scale(1);
    }
    33% {
      transform: translate(${randomX1}px, ${randomY1}px) scale(${randomScale1});
    }
    66% {
      transform: translate(${randomX2}px, ${randomY2}px) scale(${randomScale2});
    }
  `;
};

const float1 = generateRandomFloat();
const float2 = generateRandomFloat();
const float3 = generateRandomFloat();
const float4 = generateRandomFloat();
const float5 = generateRandomFloat();
const float6 = generateRandomFloat();

const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: -1;
  filter: contrast(40);
`;

const Blob = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(8px);
  mix-blend-mode: hard-light;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
`;

const Blob1 = styled(Blob)`
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #2e7d2fff 0%, #fc6dab00 70%);
  top: 20%;
  left: 10%;
  animation: ${float1} 12s infinite;
`;

const Blob2 = styled(Blob)`
  width: 250px;
  height: 200px;
  background: radial-gradient(circle, #2e7d2fff 0%, #ef6f6c00 70%);
  top: 0%;
  left: 20%;
  animation: ${float2} 12s infinite;
`;

const Blob3 = styled(Blob)`
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #820933 0%, #fc6dab00 70%);
  top: 60%;
  left: 60%;
  animation: ${float3} 15s infinite;
`;

const Blob4 = styled(Blob)`
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, #820933 0%, #fc6dab00 70%);
  top: 40%;
  left: 80%;
  animation: ${float4} 18s infinite;
`;

const Blob5 = styled(Blob)`
  width: 280px;
  height: 280px;
  background: radial-gradient(circle, #ca7fdbff 0%, #fc6dab00 70%);
  top: 70%;
  left: 20%;
  animation: ${float5} 14s infinite;
`;

const Blob6 = styled(Blob)`
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, #ca7fdbff 0%, #fc6dab00 70%);
  top: 10%;
  left: 50%;
  animation: ${float6} 16s infinite;
`;

const LavaLamp = () => {
  return (
    <Container>
      <Blob1 />
      <Blob2 />
      <Blob3 />
      <Blob4 />
      <Blob5 />
      <Blob6 />
    </Container>
  );
};

export default LavaLamp;

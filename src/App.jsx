import React from "react";
import styled from "styled-components";
import GlobalStyles from "./styles/GlobalStyle";

import Button from "./ui/Button";
import Input from "./ui/Input";
import Heading from "./ui/Heading";
import Row from "./ui/Row";

const DivSection = styled.div`
  padding: 4rem;
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <DivSection>
        <Row type="horizontal">
          <Heading as="h1">The Wild Oasis</Heading>
          <Heading as="h2">Check in and Out</Heading>
          <Button>Check in</Button>
          <Button>Check Out</Button>
        </Row>
        <Row>
          <form action="vertical">
            <Heading as="h3">Form</Heading>
            <Input type="number" placeholder="Number of Guest " />
          </form>
        </Row>
      </DivSection>
    </>
  );
}

export default App;

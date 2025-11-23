import React from "react";
import { Box, Container, Divider, Paper, Stack, Typography } from "@mui/material";
import { ChauContainer } from "../components/PageTemplate";
import { defaultIntro } from "../shared/sharedConstants";

const Chau: React.FC = () => {

  return (
    <Box>

    </Box>
  )
}
const SkillsBox: React.FC = () => {

  return (
    <Box>
      <Paper square elevation={0} sx={{ marginTop: "60px" }}>
        <Container >
          <Box>
            <Stack direction={"row"}
              alignItems={"center"} justifyContent={"space-evenly"}
              sx={{ height: "60vh" }}
              spacing={5}
              divider={<Divider orientation="vertical" flexItem />}
            >
              <Stack direction={"column"} justifyContent={"center"} alignItems={"flex-end"} sx={{ width: "50%" }}>
                <Typography color={"text.primary"} variant="name">Chau Tran</Typography>
                <Typography color={"text.primary"} variant="job">Software Engineer</Typography>
              </Stack>
              <Stack direction={"column"} justifyContent={"center"} alignItems={"flex-start"} sx={{ width:"50%" }}>
                {
                  defaultIntro.map((intro, id) => (
                    <Typography key={`intro-${id}`} color={"text.primary"} sx={{ whiteSpace: "pre-line" }} variant={intro.variant}>
                      {intro.line}
                    </Typography>
                  ))
                }
              </Stack>
            </Stack>
          </Box>
        </Container>
      </Paper>
    </Box>
  )
}
const Contact: React.FC = () => {

  return (
    <Box>

    </Box>
  )
}

const Home: React.FC = () => {
  return (
    <ChauContainer>
      <Chau />
      <SkillsBox />
      <Contact />
    </ChauContainer>
  );
}

export default Home;

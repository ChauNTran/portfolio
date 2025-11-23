import React from "react";
import { Typography } from "@mui/material";
import { useParams } from "react-router-dom";

const WorkInfo: React.FC = () => {

  const {projectName} = useParams();

  return (
    <div>
      <Typography>
        Work {projectName}
      </Typography>
    </div>
  );
}

export default WorkInfo;

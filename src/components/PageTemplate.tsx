import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Box,
  Button,
  Collapse,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  Stack,
  Toolbar
} from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  Menu,
  KeyboardArrowUp,
  KeyboardArrowDown
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import {defaultPaths} from "../shared/sharedConstants";


declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    name: true;
  }
}

declare module '@mui/material/styles' {
  interface TypographyVariants {
    name: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    name?: React.CSSProperties;
  }
}

export const theme = createTheme({
  palette: {
    primary: {
      main: '#8810EF',
    },
    secondary: {
      main: '#10EF88',
    }
  },
  typography: {
    fontFamily: 'Noto Sans, Poiret One',
    fontWeightLight: 400,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
    name: {
      fontFamily: 'Poiret One',
      fontWeight: 400,
      fontSize: '6rem',
      lineHeight: 1.3,
      letterSpacing: '-0.01562em'
    },
    job: {
      fontFamily: 'Poiret One',
      fontWeight: 400,
      fontSize: '2.125rem',
      lineHeight: 1.3,
      letterSpacing: '0.00735em'
    },
    h1: {
      fontFamily: 'Josefin Sans',
      lineHeight: 1.3
    },
    h2: {
      fontFamily: 'Josefin Sans',
      lineHeight: 1.3
    },
    h3: {
      fontFamily: 'Josefin Sans',
      lineHeight: 1.3
    },
    h4: {
      fontFamily: 'Josefin Sans',
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: 'Josefin Sans',
      lineHeight: 1.3,
    },
    h6: {
      fontFamily: 'Josefin Sans',
      lineHeight: 1.3,
    },
    body1: {
      lineHeight: 1.6
    },
    button: {
      fontFamily: 'Josefin Sans',
      fontSize: '1.2rem'
    }
  },
  components: {
    MuiTypography: {
      variants: [
        {
          props: { variant: "name" }
        },
      ],
    },
})

interface NavBarProps {
  clickMenu: Function
  paths: Array<any>
}
const NavBar: React.FC<NavBarProps> = (props) => {
  
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar color={'primary'} position="fixed">
        <Toolbar>
          <Stack direction={'row'} alignItems={'center'} spacing={5}>
            <IconButton onClick={() => props.clickMenu()}>
              <Menu style={{ fill: 'white' }} />
            </IconButton>
            {props.paths.map((button) => (
              <Button key={`nav-${button.name}`} color="inherit" onClick={() => { window.location = button.url }}>{button.name}</Button>
            ))}
          </Stack>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export const ChauContainer: React.FC<{children: React.ReactNode}> = (props) => {

  const [openDrawer, setOpenDrawer] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const navigate = useNavigate()

  return (
    <ThemeProvider theme={theme}>
      <NavBar paths={defaultPaths} clickMenu={() => setOpenDrawer(true)} />
      <Drawer open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <Box width={300}>
          <List>
            {
              defaultPaths.map((path) => (
                <div key={path.name}>
                  <ListItem>
                    <ListItemButton onClick={() => { navigate(path.url) }}>
                      <ListItemText primary={path.name} />
                    </ListItemButton>
                    {
                      path.hasOwnProperty('projects') &&
                      <IconButton onClick={(e) => {
                        e.stopPropagation();
                        setProjectsOpen(!projectsOpen);
                      }}>
                        {projectsOpen ? <KeyboardArrowDown /> : <KeyboardArrowUp />}
                      </IconButton>
                    }
                  </ListItem>
                  {
                    path.hasOwnProperty('projects') &&
                    <Collapse in={projectsOpen} timeout="auto" unmountOnExit>
                      <List component="div" disablePadding>
                        {
                          path.projects &&
                          path.projects.map(project => {
                            return (
                              <ListItem key={`sidebar${project.title}`}>
                                <ListItemButton onClick={() => { navigate(project.link) }}>
                                  <ListItemText primary={project.title} />
                                </ListItemButton>
                              </ListItem>
                            );
                          })
                        }
                      </List>
                    </Collapse>
                  }
                </div>
              ))}
          </List>
        </Box>
      </Drawer>
      <Box>
        {props.children}
      </Box>
    </ThemeProvider>
  )
}
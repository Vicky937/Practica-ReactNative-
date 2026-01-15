import { createStaticNavigation } from "@react-navigation/native";
import LoginScreen from "../Screens/LoginScreen";
//import {createNativeStackNavigator} from "@react-navigation/native-stack";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from "../Screens/HomeScreen";
import ListaStudentsScreen from "../Screens/ListStudentsScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import TaskListScreen from "../Screens/TaskListScreen";
import { Icon } from "@rneui/base";
import DetalleTareaScreen from "../Screens/DetalleTareaScreen";
import SingUpScreen from "../Screens/SingUpScreen";
import TaskFormScreen from "../Screens/TaskFormScreen"
import UpdateTaskScreen from "../Screens/UpdateTaskScreen"


    
    const HomeStack = createNativeStackNavigator({
        screens:{
            HomeMain: {
                screen: HomeScreen,
                options: {
                    headerShow: false
            }
            },
            ListStudents:{
                screen: ListaStudentsScreen,
                options: {
                    headerShow: false
                }
            }
        }
    })
    const TaskStack = createNativeStackNavigator({
        screens:{
            TaskList:{
                screen: TaskListScreen,
                options:{
                    headerShown: false
                }
            },
             DetalleTarea: {
                screen: DetalleTareaScreen,
                options: { 
                    headerShown: false 
                }
        },
        TaskForm: {
            screen: TaskFormScreen,
            options:{
                headerShown: false
            }
        },
        UpdateTask:{
            screen: UpdateTaskScreen,
            options:{
                headerShown:false
            }
        }
        }
    })
    const MyTabs = createBottomTabNavigator({
        screenOptions:({route})=>({
                tabBarActiveTintColor: 'navy',
                tabBarInactiveTintColor:'gray',
            }),
       screens: {
            HomeTab:{
                screen: HomeStack,
                options:{
                    headerShown: false,
                    tabBarLabel: 'Home',
                    tabBarIcon: ({focused, color, size})=>(
                        <Icon
                            name={focused ? 'home' : 'home-outline'}
                            type="ionicon"
                            size={size}
                            color={color}/>
                    )
                }
            },
            TaskLisTab:{
                screen: TaskStack,
                options:{
                    headerShown: false,
                    tabBarLabel: 'Tasks',
                    tabBarIcon:({focused, color, size})=>(
                        <Icon
                        name={focused ? 'list' : 'list-outline'}
                        type="ionicon"
                        size={size}
                        color={color} />
                    )
                }
            }
       }
    });
    const RootStack = createNativeStackNavigator({
        screens: {
            Login: {screen: LoginScreen,
                options:{
                    headerShow: false
                }
            },
            SingUp: { screen: SingUpScreen,
                options:{
                    headerShown: false
                }
            },
            Home:{
                screen: MyTabs,
                options:{
                    headerShown: false
                }
            },
           
        },
        
    }); 
    const Navigation = createStaticNavigation(RootStack);
    export default Navigation;

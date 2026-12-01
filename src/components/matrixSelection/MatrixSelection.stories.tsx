import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { fn } from 'storybook/test';
import { MatrixSelection } from './MatrixSelection';
import {MatrixOperation} from "@/types/matrix";
import { PaperProvider } from 'react-native-paper';

const meta = {
    title: 'Components/Matrix Selection',
    component: MatrixSelection,
    decorators: [
        (Story) => (
            <PaperProvider>
                <View
                    style={{
                        flex: 1,
                        padding: 24,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: "white",
                    }}
                >
                    <Story />
                </View>
            </PaperProvider>
        ),
    ],
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    tags: ['autodocs'],
    // Use `fn` to spy on the onPress arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
    args: { onPress: fn() },

} satisfies Meta<typeof MatrixSelection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Standard: Story = {
    args: {
        operation: MatrixOperation.Add
    },
};
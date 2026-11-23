import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { PaperProvider, Text } from 'react-native-paper';
import type { Meta, StoryObj } from '@storybook/react-native';

import { MatrixDimensionSelector } from './MatrixDimensionSelector';

const meta = {
    title: 'Components/Matrix Dimension Selector',
    component: MatrixDimensionSelector,

    args: {
        label: 'Rows',
        value: 2,
        onChange: () => {},
    },

    decorators: [
        (Story) => (
            <PaperProvider>
                <View
                    style={{
                        flex: 1,
                        padding: 24,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Story />
                </View>
            </PaperProvider>
        ),
    ],

    render: function InteractiveSelector(args) {
        const [value, setValue] = useState(args.value);

        // Reset when the story's initial value changes.
        useEffect(() => {
            setValue(args.value);
        }, [args.value]);

        return (
            <>
                <MatrixDimensionSelector
                    {...args}
                    value={value}
                    onChange={(selectedValue) => {
                        setValue(selectedValue);
                        args.onChange(selectedValue);
                    }}
                />

                <Text style={{ marginTop: 16 }}>
                    Selected value: {value}
                </Text>
            </>
        );
    },
} satisfies Meta<typeof MatrixDimensionSelector>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Rows: Story = {
    args: {
        label: 'Rows',
        value: 2,
    },
};

export const Columns: Story = {
    args: {
        label: 'Columns',
        value: 3,
    },
};

export const MinimumValue: Story = {
    args: {
        label: 'Rows',
        value: 1,
    },
};

export const MaximumValue: Story = {
    args: {
        label: 'Columns',
        value: 10,
    },
};
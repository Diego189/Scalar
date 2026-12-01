import { useState } from 'react';
import { Button, Menu } from 'react-native-paper';

type MatrixDimensionSelectorProps = {
    label: 'Rows' | 'Columns';
    value: number;
    onChange: (value: number) => void;
};

const dimensions = Array.from({ length: 10 }, (_, index) => index + 1);

export function MatrixDimensionSelector({
                                            label,
                                            value,
                                            onChange,
                                        }: MatrixDimensionSelectorProps) {
    const [visible, setVisible] = useState(false);

    return (
        <Menu
            visible={visible}
            onDismiss={() => setVisible(false)}
            anchorPosition="bottom"
            anchor={
                <Button
                    compact
                    icon="chevron-down"
                    contentStyle={{ flexDirection: 'row-reverse' }}
                    textColor={"black"}
                    onPress={() => setVisible(true)}
                >
                    {label}: {value}
                </Button>
            }
        >
            {dimensions.map((dimension) => (
                <Menu.Item
                    key={dimension}
                    title={String(dimension)}
                    onPress={() => {
                        onChange(dimension);
                        setVisible(false);
                    }}
                />
            ))}
        </Menu>
    );
}
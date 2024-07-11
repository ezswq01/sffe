import ReactSelect from "react-select";

import { ChevronDown, X } from "lucide-react";
import { components } from "react-select";

export const CustomSelect = ({ size = "sm", ...props }) => {
    const IndicatorSeperator = () => {
        return null;
    };
    const SelectContainer = (props) => {
        return (
            <components.SelectContainer {...props} />
        )
    }
    const ValueContainer = (props) => {
        return (
            <components.ValueContainer {...props} className={`${
                size == "sm" ? "text-sm" : size == "md" ? "text-md" : "text-lg"
            }`} />
        )
    }
    const Option = (props) => {
        return (
            <components.Option {...props} className={`${
                size == "sm" ? "!text-sm" : size == "md" ? "!text-md" : "!text-lg"
            }`} />
        )
    }   
    const Menu = ({
          ...props
    }) => {
        return (
            <components.Menu 
                {...props} 
                className="!m-0 border border-input !rounded-0 !shadow-0 !ring-0 !z-50"
            >
                <div>
                  {props.children}
                </div>
            </components.Menu>
        )
    }
    const Placeholder = (props) => {
        return (
            <components.Placeholder {...props} className={`${
                size == "sm" ? "text-sm" : size == "md" ? "text-md" : "text-lg"
            } !text-muted-foreground`}/>
        )
    }
    const Control = (props) => {
        let cxClass = "";
        if (props.menuIsOpen) {
            cxClass = "!ring-1 !ring-primary";
        } else {
            cxClass = "!ring-0";
        }
        return (
            <components.Control
                {...props}
                className={`
                    border 
                    !border-input 
                    !rounded-lg !shadow-0
                    !min-h-[36px]
                    !items-center
                    ${cxClass}
                `} 
            />
        )
    }
    const NoOptionsMessage  = (props) => {
        return (
            <components.NoOptionsMessage {...props} className={`${
                size == "sm" ? "!text-sm" : size == "md" ? "!text-md" : "!text-lg"
            }`} />
        )
    }
    const DropdownIndicator = (props) => {
        return (
            <components.DropdownIndicator {...props}>
                <ChevronDown strokeWidth="1" className="text-primary h-[16px]" />
            </components.DropdownIndicator>
        );
    };
    const ClearIndicator = (props) => {
        return (
            <X strokeWidth="1" className="text-primary h-[16px]" onClick={() => {
                props.clearValue();
                props.selectProps.onMenuClose();
            }} /> // NOT USING DEFAULT COMPONENTS BECAUSE IT'S TRIGGER CLICKING BODY
        )
    }
    return (
        <ReactSelect
            {...props}
            components={{
                DropdownIndicator: DropdownIndicator,
                IndicatorSeparator: IndicatorSeperator,
                SelectContainer: SelectContainer,
                ValueContainer: ValueContainer,
                Menu: Menu,
                Placeholder: Placeholder,
                Control: Control,
                Option: Option,
                NoOptionsMessage : NoOptionsMessage,
                ClearIndicator: ClearIndicator
            }}
        />
    );
};

import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Activate Type",
					"value": "GET Activate Type",
					"action": "GET Activate Type",
					"description": "<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html\">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and region, use <a href=\"AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html\">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ActivateType"
						}
					}
				},
				{
					"name": "POST Activate Type",
					"value": "POST Activate Type",
					"action": "POST Activate Type",
					"description": "<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html\">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and region, use <a href=\"AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html\">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ActivateType"
						}
					}
				},
				{
					"name": "GET Batch Describe Type Configurations",
					"value": "GET Batch Describe Type Configurations",
					"action": "GET Batch Describe Type Configurations",
					"description": "<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and region.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=BatchDescribeTypeConfigurations"
						}
					}
				},
				{
					"name": "POST Batch Describe Type Configurations",
					"value": "POST Batch Describe Type Configurations",
					"action": "POST Batch Describe Type Configurations",
					"description": "<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and region.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=BatchDescribeTypeConfigurations"
						}
					}
				},
				{
					"name": "GET Cancel Update Stack",
					"value": "GET Cancel Update Stack",
					"action": "GET Cancel Update Stack",
					"description": "<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CancelUpdateStack"
						}
					}
				},
				{
					"name": "POST Cancel Update Stack",
					"value": "POST Cancel Update Stack",
					"action": "POST Cancel Update Stack",
					"description": "<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CancelUpdateStack"
						}
					}
				},
				{
					"name": "GET Continue Update Rollback",
					"value": "GET Continue Update Rollback",
					"action": "GET Continue Update Rollback",
					"description": "<p>For a specified stack that's in the <code>UPDATE_ROLLBACK_FAILED</code> state, continues rolling it back to the <code>UPDATE_ROLLBACK_COMPLETE</code> state. Depending on the cause of the failure, you can manually <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> fix the error</a> and continue the rollback. By continuing the rollback, you can return your stack to a working state (the <code>UPDATE_ROLLBACK_COMPLETE</code> state), and then try to update the stack again.</p> <p>A stack goes into the <code>UPDATE_ROLLBACK_FAILED</code> state when CloudFormation can't roll back all changes after a failed stack update. For example, you might have a stack that's rolling back to an old database instance that was deleted outside of CloudFormation. Because CloudFormation doesn't know the database was deleted, it assumes that the database instance still exists and attempts to roll back to it, causing the update rollback to fail.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ContinueUpdateRollback"
						}
					}
				},
				{
					"name": "POST Continue Update Rollback",
					"value": "POST Continue Update Rollback",
					"action": "POST Continue Update Rollback",
					"description": "<p>For a specified stack that's in the <code>UPDATE_ROLLBACK_FAILED</code> state, continues rolling it back to the <code>UPDATE_ROLLBACK_COMPLETE</code> state. Depending on the cause of the failure, you can manually <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> fix the error</a> and continue the rollback. By continuing the rollback, you can return your stack to a working state (the <code>UPDATE_ROLLBACK_COMPLETE</code> state), and then try to update the stack again.</p> <p>A stack goes into the <code>UPDATE_ROLLBACK_FAILED</code> state when CloudFormation can't roll back all changes after a failed stack update. For example, you might have a stack that's rolling back to an old database instance that was deleted outside of CloudFormation. Because CloudFormation doesn't know the database was deleted, it assumes that the database instance still exists and attempts to roll back to it, causing the update rollback to fail.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ContinueUpdateRollback"
						}
					}
				},
				{
					"name": "GET Create Change Set",
					"value": "GET Create Change Set",
					"action": "GET Create Change Set",
					"description": "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateChangeSet"
						}
					}
				},
				{
					"name": "POST Create Change Set",
					"value": "POST Create Change Set",
					"action": "POST Create Change Set",
					"description": "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateChangeSet"
						}
					}
				},
				{
					"name": "GET Create Stack",
					"value": "GET Create Stack",
					"action": "GET Create Stack",
					"description": "Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the <a>DescribeStacks</a>operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateStack"
						}
					}
				},
				{
					"name": "POST Create Stack",
					"value": "POST Create Stack",
					"action": "POST Create Stack",
					"description": "Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the <a>DescribeStacks</a>operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateStack"
						}
					}
				},
				{
					"name": "GET Create Stack Instances",
					"value": "GET Create Stack Instances",
					"action": "GET Create Stack Instances",
					"description": "Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either <code>Accounts</code> or <code>DeploymentTargets</code>, and you must specify at least one value for <code>Regions</code>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateStackInstances"
						}
					}
				},
				{
					"name": "POST Create Stack Instances",
					"value": "POST Create Stack Instances",
					"action": "POST Create Stack Instances",
					"description": "Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either <code>Accounts</code> or <code>DeploymentTargets</code>, and you must specify at least one value for <code>Regions</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateStackInstances"
						}
					}
				},
				{
					"name": "GET Create Stack Set",
					"value": "GET Create Stack Set",
					"action": "GET Create Stack Set",
					"description": "Creates a stack set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateStackSet"
						}
					}
				},
				{
					"name": "POST Create Stack Set",
					"value": "POST Create Stack Set",
					"action": "POST Create Stack Set",
					"description": "Creates a stack set.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateStackSet"
						}
					}
				},
				{
					"name": "GET Deactivate Type",
					"value": "GET Deactivate Type",
					"action": "GET Deactivate Type",
					"description": "<p>Deactivates a public extension that was previously activated in this account and region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeactivateType"
						}
					}
				},
				{
					"name": "POST Deactivate Type",
					"value": "POST Deactivate Type",
					"action": "POST Deactivate Type",
					"description": "<p>Deactivates a public extension that was previously activated in this account and region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeactivateType"
						}
					}
				},
				{
					"name": "GET Delete Change Set",
					"value": "GET Delete Change Set",
					"action": "GET Delete Change Set",
					"description": "<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteChangeSet"
						}
					}
				},
				{
					"name": "POST Delete Change Set",
					"value": "POST Delete Change Set",
					"action": "POST Delete Change Set",
					"description": "<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteChangeSet"
						}
					}
				},
				{
					"name": "GET Delete Stack",
					"value": "GET Delete Stack",
					"action": "GET Delete Stack",
					"description": "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteStack"
						}
					}
				},
				{
					"name": "POST Delete Stack",
					"value": "POST Delete Stack",
					"action": "POST Delete Stack",
					"description": "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteStack"
						}
					}
				},
				{
					"name": "GET Delete Stack Instances",
					"value": "GET Delete Stack Instances",
					"action": "GET Delete Stack Instances",
					"description": "Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteStackInstances"
						}
					}
				},
				{
					"name": "POST Delete Stack Instances",
					"value": "POST Delete Stack Instances",
					"action": "POST Delete Stack Instances",
					"description": "Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteStackInstances"
						}
					}
				},
				{
					"name": "GET Delete Stack Set",
					"value": "GET Delete Stack Set",
					"action": "GET Delete Stack Set",
					"description": "Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteStackSet"
						}
					}
				},
				{
					"name": "POST Delete Stack Set",
					"value": "POST Delete Stack Set",
					"action": "POST Delete Stack Set",
					"description": "Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteStackSet"
						}
					}
				},
				{
					"name": "GET Deregister Type",
					"value": "GET Deregister Type",
					"action": "GET Deregister Type",
					"description": "<p>Marks an extension or extension version as <code>DEPRECATED</code> in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations.</p> <p>To deregister an entire extension, you must individually deregister all active versions of that extension. If an extension has only a single active version, deregistering that version results in the extension itself being deregistered and marked as deprecated in the registry.</p> <p>You can't deregister the default version of an extension if there are other active version of that extension. If you do deregister the default version of an extension, the extension type itself is deregistered as well and marked as deprecated.</p> <p>To view the deprecation status of an extension or extension version, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html\">DescribeType</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeregisterType"
						}
					}
				},
				{
					"name": "POST Deregister Type",
					"value": "POST Deregister Type",
					"action": "POST Deregister Type",
					"description": "<p>Marks an extension or extension version as <code>DEPRECATED</code> in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations.</p> <p>To deregister an entire extension, you must individually deregister all active versions of that extension. If an extension has only a single active version, deregistering that version results in the extension itself being deregistered and marked as deprecated in the registry.</p> <p>You can't deregister the default version of an extension if there are other active version of that extension. If you do deregister the default version of an extension, the extension type itself is deregistered as well and marked as deprecated.</p> <p>To view the deprecation status of an extension or extension version, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html\">DescribeType</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeregisterType"
						}
					}
				},
				{
					"name": "GET Describe Account Limits",
					"value": "GET Describe Account Limits",
					"action": "GET Describe Account Limits",
					"description": "Retrieves your account's CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html\">CloudFormation Quotas</a> in the <i>CloudFormation User Guide</i>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeAccountLimits"
						}
					}
				},
				{
					"name": "POST Describe Account Limits",
					"value": "POST Describe Account Limits",
					"action": "POST Describe Account Limits",
					"description": "Retrieves your account's CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html\">CloudFormation Quotas</a> in the <i>CloudFormation User Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeAccountLimits"
						}
					}
				},
				{
					"name": "GET Describe Change Set",
					"value": "GET Describe Change Set",
					"action": "GET Describe Change Set",
					"description": "Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html\">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeChangeSet"
						}
					}
				},
				{
					"name": "POST Describe Change Set",
					"value": "POST Describe Change Set",
					"action": "POST Describe Change Set",
					"description": "Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html\">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeChangeSet"
						}
					}
				},
				{
					"name": "GET Describe Change Set Hooks",
					"value": "GET Describe Change Set Hooks",
					"action": "GET Describe Change Set Hooks",
					"description": "Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeChangeSetHooks"
						}
					}
				},
				{
					"name": "POST Describe Change Set Hooks",
					"value": "POST Describe Change Set Hooks",
					"action": "POST Describe Change Set Hooks",
					"description": "Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeChangeSetHooks"
						}
					}
				},
				{
					"name": "GET Describe Publisher",
					"value": "GET Describe Publisher",
					"action": "GET Describe Publisher",
					"description": "<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don't supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html\">RegisterPublisher</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html\">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribePublisher"
						}
					}
				},
				{
					"name": "POST Describe Publisher",
					"value": "POST Describe Publisher",
					"action": "POST Describe Publisher",
					"description": "<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don't supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html\">RegisterPublisher</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html\">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribePublisher"
						}
					}
				},
				{
					"name": "GET Describe Stack Drift Detection Status",
					"value": "GET Describe Stack Drift Detection Status",
					"action": "GET Describe Stack Drift Detection Status",
					"description": "<p>Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack's actual configuration differs, or has <i>drifted</i>, from it's expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html\">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <a>DetectStackDrift</a> to initiate a stack drift detection operation. <code>DetectStackDrift</code> returns a <code>StackDriftDetectionId</code> you can use to monitor the progress of the operation using <code>DescribeStackDriftDetectionStatus</code>. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackDriftDetectionStatus"
						}
					}
				},
				{
					"name": "POST Describe Stack Drift Detection Status",
					"value": "POST Describe Stack Drift Detection Status",
					"action": "POST Describe Stack Drift Detection Status",
					"description": "<p>Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack's actual configuration differs, or has <i>drifted</i>, from it's expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html\">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <a>DetectStackDrift</a> to initiate a stack drift detection operation. <code>DetectStackDrift</code> returns a <code>StackDriftDetectionId</code> you can use to monitor the progress of the operation using <code>DescribeStackDriftDetectionStatus</code>. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackDriftDetectionStatus"
						}
					}
				},
				{
					"name": "GET Describe Stack Events",
					"value": "GET Describe Stack Events",
					"action": "GET Describe Stack Events",
					"description": "<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack's event history, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html\">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackEvents"
						}
					}
				},
				{
					"name": "POST Describe Stack Events",
					"value": "POST Describe Stack Events",
					"action": "POST Describe Stack Events",
					"description": "<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack's event history, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html\">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackEvents"
						}
					}
				},
				{
					"name": "GET Describe Stack Instance",
					"value": "GET Describe Stack Instance",
					"action": "GET Describe Stack Instance",
					"description": "<p>Returns the stack instance that's associated with the specified stack set, Amazon Web Services account, and Region.</p> <p>For a list of stack instances that are associated with a specific stack set, use <a>ListStackInstances</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackInstance"
						}
					}
				},
				{
					"name": "POST Describe Stack Instance",
					"value": "POST Describe Stack Instance",
					"action": "POST Describe Stack Instance",
					"description": "<p>Returns the stack instance that's associated with the specified stack set, Amazon Web Services account, and Region.</p> <p>For a list of stack instances that are associated with a specific stack set, use <a>ListStackInstances</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackInstance"
						}
					}
				},
				{
					"name": "GET Describe Stack Resource",
					"value": "GET Describe Stack Resource",
					"action": "GET Describe Stack Resource",
					"description": "<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackResource"
						}
					}
				},
				{
					"name": "POST Describe Stack Resource",
					"value": "POST Describe Stack Resource",
					"action": "POST Describe Stack Resource",
					"description": "<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackResource"
						}
					}
				},
				{
					"name": "GET Describe Stack Resource Drifts",
					"value": "GET Describe Stack Resource Drifts",
					"action": "GET Describe Stack Resource Drifts",
					"description": "<p>Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all supported resources for a given stack.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackResourceDrifts"
						}
					}
				},
				{
					"name": "POST Describe Stack Resource Drifts",
					"value": "POST Describe Stack Resource Drifts",
					"action": "POST Describe Stack Resource Drifts",
					"description": "<p>Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all supported resources for a given stack.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackResourceDrifts"
						}
					}
				},
				{
					"name": "GET Describe Stack Resources",
					"value": "GET Describe Stack Resources",
					"action": "GET Describe Stack Resources",
					"description": "<p>Returns Amazon Web Services resource descriptions for running and deleted stacks. If <code>StackName</code> is specified, all the associated resources that are part of the stack are returned. If <code>PhysicalResourceId</code> is specified, the associated resources of the stack that the resource belongs to are returned.</p> <note> <p>Only the first 100 resources will be returned. If your stack has more resources than this, you should use <code>ListStackResources</code> instead.</p> </note> <p>For deleted stacks, <code>DescribeStackResources</code> returns resource information for up to 90 days after the stack has been deleted.</p> <p>You must specify either <code>StackName</code> or <code>PhysicalResourceId</code>, but not both. In addition, you can specify <code>LogicalResourceId</code> to filter the returned result. For more information about resources, the <code>LogicalResourceId</code> and <code>PhysicalResourceId</code>, go to the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/\">CloudFormation User Guide</a>.</p> <note> <p>A <code>ValidationError</code> is returned if you specify both <code>StackName</code> and <code>PhysicalResourceId</code> in the same request.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackResources"
						}
					}
				},
				{
					"name": "POST Describe Stack Resources",
					"value": "POST Describe Stack Resources",
					"action": "POST Describe Stack Resources",
					"description": "<p>Returns Amazon Web Services resource descriptions for running and deleted stacks. If <code>StackName</code> is specified, all the associated resources that are part of the stack are returned. If <code>PhysicalResourceId</code> is specified, the associated resources of the stack that the resource belongs to are returned.</p> <note> <p>Only the first 100 resources will be returned. If your stack has more resources than this, you should use <code>ListStackResources</code> instead.</p> </note> <p>For deleted stacks, <code>DescribeStackResources</code> returns resource information for up to 90 days after the stack has been deleted.</p> <p>You must specify either <code>StackName</code> or <code>PhysicalResourceId</code>, but not both. In addition, you can specify <code>LogicalResourceId</code> to filter the returned result. For more information about resources, the <code>LogicalResourceId</code> and <code>PhysicalResourceId</code>, go to the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/\">CloudFormation User Guide</a>.</p> <note> <p>A <code>ValidationError</code> is returned if you specify both <code>StackName</code> and <code>PhysicalResourceId</code> in the same request.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackResources"
						}
					}
				},
				{
					"name": "GET Describe Stack Set",
					"value": "GET Describe Stack Set",
					"action": "GET Describe Stack Set",
					"description": "Returns the description of the specified stack set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackSet"
						}
					}
				},
				{
					"name": "POST Describe Stack Set",
					"value": "POST Describe Stack Set",
					"action": "POST Describe Stack Set",
					"description": "Returns the description of the specified stack set.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackSet"
						}
					}
				},
				{
					"name": "GET Describe Stack Set Operation",
					"value": "GET Describe Stack Set Operation",
					"action": "GET Describe Stack Set Operation",
					"description": "Returns the description of the specified stack set operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStackSetOperation"
						}
					}
				},
				{
					"name": "POST Describe Stack Set Operation",
					"value": "POST Describe Stack Set Operation",
					"action": "POST Describe Stack Set Operation",
					"description": "Returns the description of the specified stack set operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStackSetOperation"
						}
					}
				},
				{
					"name": "GET Describe Stacks",
					"value": "GET Describe Stacks",
					"action": "GET Describe Stacks",
					"description": "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeStacks"
						}
					}
				},
				{
					"name": "POST Describe Stacks",
					"value": "POST Describe Stacks",
					"action": "POST Describe Stacks",
					"description": "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeStacks"
						}
					}
				},
				{
					"name": "GET Describe Type",
					"value": "GET Describe Type",
					"action": "GET Describe Type",
					"description": "<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeType"
						}
					}
				},
				{
					"name": "POST Describe Type",
					"value": "POST Describe Type",
					"action": "POST Describe Type",
					"description": "<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeType"
						}
					}
				},
				{
					"name": "GET Describe Type Registration",
					"value": "GET Describe Type Registration",
					"action": "GET Describe Type Registration",
					"description": "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <code> <a>RegisterType</a> </code>, you can then use <code> <a>DescribeTypeRegistration</a> </code> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <code> <a>DescribeType</a> </code> to return detailed information about an extension.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeTypeRegistration"
						}
					}
				},
				{
					"name": "POST Describe Type Registration",
					"value": "POST Describe Type Registration",
					"action": "POST Describe Type Registration",
					"description": "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <code> <a>RegisterType</a> </code>, you can then use <code> <a>DescribeTypeRegistration</a> </code> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <code> <a>DescribeType</a> </code> to return detailed information about an extension.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeTypeRegistration"
						}
					}
				},
				{
					"name": "GET Detect Stack Drift",
					"value": "GET Detect Stack Drift",
					"action": "GET Detect Stack Drift",
					"description": "<p>Detects whether a stack's actual configuration differs, or has <i>drifted</i>, from it's expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html\">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackDrift</code> to detect drift on all supported resources for a given stack, or <a>DetectStackResourceDrift</a> to detect drift on individual resources.</p> <p>For a list of stack resources that currently support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p> <code>DetectStackDrift</code> can take up to several minutes, depending on the number of resources contained within the stack. Use <a>DescribeStackDriftDetectionStatus</a> to monitor the progress of a detect stack drift operation. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p> <p>When detecting drift on a stack, CloudFormation doesn't detect drift on any nested stacks belonging to that stack. Perform <code>DetectStackDrift</code> directly on the nested stack itself.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DetectStackDrift"
						}
					}
				},
				{
					"name": "POST Detect Stack Drift",
					"value": "POST Detect Stack Drift",
					"action": "POST Detect Stack Drift",
					"description": "<p>Detects whether a stack's actual configuration differs, or has <i>drifted</i>, from it's expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html\">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackDrift</code> to detect drift on all supported resources for a given stack, or <a>DetectStackResourceDrift</a> to detect drift on individual resources.</p> <p>For a list of stack resources that currently support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p> <code>DetectStackDrift</code> can take up to several minutes, depending on the number of resources contained within the stack. Use <a>DescribeStackDriftDetectionStatus</a> to monitor the progress of a detect stack drift operation. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p> <p>When detecting drift on a stack, CloudFormation doesn't detect drift on any nested stacks belonging to that stack. Perform <code>DetectStackDrift</code> directly on the nested stack itself.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DetectStackDrift"
						}
					}
				},
				{
					"name": "GET Detect Stack Resource Drift",
					"value": "GET Detect Stack Resource Drift",
					"action": "GET Detect Stack Resource Drift",
					"description": "<p>Returns information about whether a resource's actual configuration differs, or has <i>drifted</i>, from it's expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html\">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackResourceDrift</code> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p> <p>Resources that don't currently support drift detection can't be checked. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DetectStackResourceDrift"
						}
					}
				},
				{
					"name": "POST Detect Stack Resource Drift",
					"value": "POST Detect Stack Resource Drift",
					"action": "POST Detect Stack Resource Drift",
					"description": "<p>Returns information about whether a resource's actual configuration differs, or has <i>drifted</i>, from it's expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html\">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackResourceDrift</code> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p> <p>Resources that don't currently support drift detection can't be checked. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DetectStackResourceDrift"
						}
					}
				},
				{
					"name": "GET Detect Stack Set Drift",
					"value": "GET Detect Stack Set Drift",
					"action": "GET Detect Stack Set Drift",
					"description": "<p>Detect drift on a stack set. When CloudFormation performs drift detection on a stack set, it performs drift detection on the stack associated with each stack instance in the stack set. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html\">How CloudFormation performs drift detection on a stack set</a>.</p> <p> <code>DetectStackSetDrift</code> returns the <code>OperationId</code> of the stack set drift detection operation. Use this operation id with <code> <a>DescribeStackSetOperation</a> </code> to monitor the progress of the drift detection operation. The drift detection operation may take some time, depending on the number of stack instances included in the stack set, in addition to the number of resources included in each stack.</p> <p>Once the operation has completed, use the following actions to return drift information:</p> <ul> <li> <p>Use <code> <a>DescribeStackSet</a> </code> to return detailed information about the stack set, including detailed information about the last <i>completed</i> drift operation performed on the stack set. (Information about drift operations that are in progress isn't included.)</p> </li> <li> <p>Use <code> <a>ListStackInstances</a> </code> to return a list of stack instances belonging to the stack set, including the drift status and last drift time checked of each instance.</p> </li> <li> <p>Use <code> <a>DescribeStackInstance</a> </code> to return detailed information about a specific stack instance, including its drift status and last drift time checked.</p> </li> </ul> <p>For more information about performing a drift detection operation on a stack set, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html\">Detecting unmanaged changes in stack sets</a>.</p> <p>You can only run a single drift detection operation on a given stack set at one time.</p> <p>To stop a drift detection stack set operation, use <code> <a>StopStackSetOperation</a> </code>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DetectStackSetDrift"
						}
					}
				},
				{
					"name": "POST Detect Stack Set Drift",
					"value": "POST Detect Stack Set Drift",
					"action": "POST Detect Stack Set Drift",
					"description": "<p>Detect drift on a stack set. When CloudFormation performs drift detection on a stack set, it performs drift detection on the stack associated with each stack instance in the stack set. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html\">How CloudFormation performs drift detection on a stack set</a>.</p> <p> <code>DetectStackSetDrift</code> returns the <code>OperationId</code> of the stack set drift detection operation. Use this operation id with <code> <a>DescribeStackSetOperation</a> </code> to monitor the progress of the drift detection operation. The drift detection operation may take some time, depending on the number of stack instances included in the stack set, in addition to the number of resources included in each stack.</p> <p>Once the operation has completed, use the following actions to return drift information:</p> <ul> <li> <p>Use <code> <a>DescribeStackSet</a> </code> to return detailed information about the stack set, including detailed information about the last <i>completed</i> drift operation performed on the stack set. (Information about drift operations that are in progress isn't included.)</p> </li> <li> <p>Use <code> <a>ListStackInstances</a> </code> to return a list of stack instances belonging to the stack set, including the drift status and last drift time checked of each instance.</p> </li> <li> <p>Use <code> <a>DescribeStackInstance</a> </code> to return detailed information about a specific stack instance, including its drift status and last drift time checked.</p> </li> </ul> <p>For more information about performing a drift detection operation on a stack set, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html\">Detecting unmanaged changes in stack sets</a>.</p> <p>You can only run a single drift detection operation on a given stack set at one time.</p> <p>To stop a drift detection stack set operation, use <code> <a>StopStackSetOperation</a> </code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DetectStackSetDrift"
						}
					}
				},
				{
					"name": "GET Estimate Template Cost",
					"value": "GET Estimate Template Cost",
					"action": "GET Estimate Template Cost",
					"description": "Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=EstimateTemplateCost"
						}
					}
				},
				{
					"name": "POST Estimate Template Cost",
					"value": "POST Estimate Template Cost",
					"action": "POST Estimate Template Cost",
					"description": "Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=EstimateTemplateCost"
						}
					}
				},
				{
					"name": "GET Execute Change Set",
					"value": "GET Execute Change Set",
					"action": "GET Execute Change Set",
					"description": "<p>Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the <a>DescribeStacks</a> action to view the status of the update.</p> <p>When you execute a change set, CloudFormation deletes all other change sets associated with the stack because they aren't valid for the updated stack.</p> <p>If a stack policy is associated with the stack, CloudFormation enforces the policy during the update. You can't specify a temporary stack policy that overrides the current policy.</p> <p>To create a change set for the entire stack hierarchy, <code>IncludeNestedStacks</code> must have been set to <code>True</code>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ExecuteChangeSet"
						}
					}
				},
				{
					"name": "POST Execute Change Set",
					"value": "POST Execute Change Set",
					"action": "POST Execute Change Set",
					"description": "<p>Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the <a>DescribeStacks</a> action to view the status of the update.</p> <p>When you execute a change set, CloudFormation deletes all other change sets associated with the stack because they aren't valid for the updated stack.</p> <p>If a stack policy is associated with the stack, CloudFormation enforces the policy during the update. You can't specify a temporary stack policy that overrides the current policy.</p> <p>To create a change set for the entire stack hierarchy, <code>IncludeNestedStacks</code> must have been set to <code>True</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ExecuteChangeSet"
						}
					}
				},
				{
					"name": "GET Get Stack Policy",
					"value": "GET Get Stack Policy",
					"action": "GET Get Stack Policy",
					"description": "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetStackPolicy"
						}
					}
				},
				{
					"name": "POST Get Stack Policy",
					"value": "POST Get Stack Policy",
					"action": "POST Get Stack Policy",
					"description": "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetStackPolicy"
						}
					}
				},
				{
					"name": "GET Get Template",
					"value": "GET Get Template",
					"action": "GET Get Template",
					"description": "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetTemplate"
						}
					}
				},
				{
					"name": "POST Get Template",
					"value": "POST Get Template",
					"action": "POST Get Template",
					"description": "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetTemplate"
						}
					}
				},
				{
					"name": "GET Get Template Summary",
					"value": "GET Get Template Summary",
					"action": "GET Get Template Summary",
					"description": "<p>Returns information about a new or existing template. The <code>GetTemplateSummary</code> action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or stack set.</p> <p>You can use the <code>GetTemplateSummary</code> action when you submit a template, or you can get template information for a stack set, or a running or deleted stack.</p> <p>For deleted stacks, <code>GetTemplateSummary</code> returns the template information for up to 90 days after the stack has been deleted. If the template doesn't exist, a <code>ValidationError</code> is returned.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetTemplateSummary"
						}
					}
				},
				{
					"name": "POST Get Template Summary",
					"value": "POST Get Template Summary",
					"action": "POST Get Template Summary",
					"description": "<p>Returns information about a new or existing template. The <code>GetTemplateSummary</code> action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or stack set.</p> <p>You can use the <code>GetTemplateSummary</code> action when you submit a template, or you can get template information for a stack set, or a running or deleted stack.</p> <p>For deleted stacks, <code>GetTemplateSummary</code> returns the template information for up to 90 days after the stack has been deleted. If the template doesn't exist, a <code>ValidationError</code> is returned.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetTemplateSummary"
						}
					}
				},
				{
					"name": "GET Import Stacks To Stack Set",
					"value": "GET Import Stacks To Stack Set",
					"action": "GET Import Stacks To Stack Set",
					"description": "<p>Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.</p> <note> <p> <code>ImportStacksToStackSet</code> is only supported by self-managed permissions.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ImportStacksToStackSet"
						}
					}
				},
				{
					"name": "POST Import Stacks To Stack Set",
					"value": "POST Import Stacks To Stack Set",
					"action": "POST Import Stacks To Stack Set",
					"description": "<p>Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.</p> <note> <p> <code>ImportStacksToStackSet</code> is only supported by self-managed permissions.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ImportStacksToStackSet"
						}
					}
				},
				{
					"name": "GET List Change Sets",
					"value": "GET List Change Sets",
					"action": "GET List Change Sets",
					"description": "Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListChangeSets"
						}
					}
				},
				{
					"name": "POST List Change Sets",
					"value": "POST List Change Sets",
					"action": "POST List Change Sets",
					"description": "Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListChangeSets"
						}
					}
				},
				{
					"name": "GET List Exports",
					"value": "GET List Exports",
					"action": "GET List Exports",
					"description": "<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html\"> <code>Fn::ImportValue</code> </a> function.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html\"> CloudFormation export stack output values</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListExports"
						}
					}
				},
				{
					"name": "POST List Exports",
					"value": "POST List Exports",
					"action": "POST List Exports",
					"description": "<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html\"> <code>Fn::ImportValue</code> </a> function.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html\"> CloudFormation export stack output values</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListExports"
						}
					}
				},
				{
					"name": "GET List Imports",
					"value": "GET List Imports",
					"action": "GET List Imports",
					"description": "<p>Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see <a>ListExports</a>.</p> <p>For more information about importing an exported output value, see the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html\"> <code>Fn::ImportValue</code> </a> function.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListImports"
						}
					}
				},
				{
					"name": "POST List Imports",
					"value": "POST List Imports",
					"action": "POST List Imports",
					"description": "<p>Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see <a>ListExports</a>.</p> <p>For more information about importing an exported output value, see the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html\"> <code>Fn::ImportValue</code> </a> function.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListImports"
						}
					}
				},
				{
					"name": "GET List Stack Instances",
					"value": "GET List Stack Instances",
					"action": "GET List Stack Instances",
					"description": "Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListStackInstances"
						}
					}
				},
				{
					"name": "POST List Stack Instances",
					"value": "POST List Stack Instances",
					"action": "POST List Stack Instances",
					"description": "Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListStackInstances"
						}
					}
				},
				{
					"name": "GET List Stack Resources",
					"value": "GET List Stack Resources",
					"action": "GET List Stack Resources",
					"description": "<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListStackResources"
						}
					}
				},
				{
					"name": "POST List Stack Resources",
					"value": "POST List Stack Resources",
					"action": "POST List Stack Resources",
					"description": "<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListStackResources"
						}
					}
				},
				{
					"name": "GET List Stack Set Operation Results",
					"value": "GET List Stack Set Operation Results",
					"action": "GET List Stack Set Operation Results",
					"description": "Returns summary information about the results of a stack set operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListStackSetOperationResults"
						}
					}
				},
				{
					"name": "POST List Stack Set Operation Results",
					"value": "POST List Stack Set Operation Results",
					"action": "POST List Stack Set Operation Results",
					"description": "Returns summary information about the results of a stack set operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListStackSetOperationResults"
						}
					}
				},
				{
					"name": "GET List Stack Set Operations",
					"value": "GET List Stack Set Operations",
					"action": "GET List Stack Set Operations",
					"description": "Returns summary information about operations performed on a stack set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListStackSetOperations"
						}
					}
				},
				{
					"name": "POST List Stack Set Operations",
					"value": "POST List Stack Set Operations",
					"action": "POST List Stack Set Operations",
					"description": "Returns summary information about operations performed on a stack set.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListStackSetOperations"
						}
					}
				},
				{
					"name": "GET List Stack Sets",
					"value": "GET List Stack Sets",
					"action": "GET List Stack Sets",
					"description": "<p>Returns summary information about stack sets that are associated with the user.</p> <ul> <li> <p>[Self-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to your Amazon Web Services account, <code>ListStackSets</code> returns all self-managed stack sets in your Amazon Web Services account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to the organization's management account, <code>ListStackSets</code> returns all stack sets in the management account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>DELEGATED_ADMIN</code> while signed in to your member account, <code>ListStackSets</code> returns all stack sets with service-managed permissions in the management account.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListStackSets"
						}
					}
				},
				{
					"name": "POST List Stack Sets",
					"value": "POST List Stack Sets",
					"action": "POST List Stack Sets",
					"description": "<p>Returns summary information about stack sets that are associated with the user.</p> <ul> <li> <p>[Self-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to your Amazon Web Services account, <code>ListStackSets</code> returns all self-managed stack sets in your Amazon Web Services account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to the organization's management account, <code>ListStackSets</code> returns all stack sets in the management account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>DELEGATED_ADMIN</code> while signed in to your member account, <code>ListStackSets</code> returns all stack sets with service-managed permissions in the management account.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListStackSets"
						}
					}
				},
				{
					"name": "GET List Stacks",
					"value": "GET List Stacks",
					"action": "GET List Stacks",
					"description": "Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListStacks"
						}
					}
				},
				{
					"name": "POST List Stacks",
					"value": "POST List Stacks",
					"action": "POST List Stacks",
					"description": "Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListStacks"
						}
					}
				},
				{
					"name": "GET List Type Registrations",
					"value": "GET List Type Registrations",
					"action": "GET List Type Registrations",
					"description": "Returns a list of registration tokens for the specified extension(s).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListTypeRegistrations"
						}
					}
				},
				{
					"name": "POST List Type Registrations",
					"value": "POST List Type Registrations",
					"action": "POST List Type Registrations",
					"description": "Returns a list of registration tokens for the specified extension(s).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListTypeRegistrations"
						}
					}
				},
				{
					"name": "GET List Type Versions",
					"value": "GET List Type Versions",
					"action": "GET List Type Versions",
					"description": "Returns summary information about the versions of an extension.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListTypeVersions"
						}
					}
				},
				{
					"name": "POST List Type Versions",
					"value": "POST List Type Versions",
					"action": "POST List Type Versions",
					"description": "Returns summary information about the versions of an extension.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListTypeVersions"
						}
					}
				},
				{
					"name": "GET List Types",
					"value": "GET List Types",
					"action": "GET List Types",
					"description": "Returns summary information about extension that have been registered with CloudFormation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListTypes"
						}
					}
				},
				{
					"name": "POST List Types",
					"value": "POST List Types",
					"action": "POST List Types",
					"description": "Returns summary information about extension that have been registered with CloudFormation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListTypes"
						}
					}
				},
				{
					"name": "GET Publish Type",
					"value": "GET Publish Type",
					"action": "GET Publish Type",
					"description": "<p>Publishes the specified extension to the CloudFormation registry as a public extension in this region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html\">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html\">RegisterPublisher</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PublishType"
						}
					}
				},
				{
					"name": "POST Publish Type",
					"value": "POST Publish Type",
					"action": "POST Publish Type",
					"description": "<p>Publishes the specified extension to the CloudFormation registry as a public extension in this region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html\">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html\">RegisterPublisher</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PublishType"
						}
					}
				},
				{
					"name": "GET Record Handler Progress",
					"value": "GET Record Handler Progress",
					"action": "GET Record Handler Progress",
					"description": "<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>. Don't use this API in your code.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RecordHandlerProgress"
						}
					}
				},
				{
					"name": "POST Record Handler Progress",
					"value": "POST Record Handler Progress",
					"action": "POST Record Handler Progress",
					"description": "<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>. Don't use this API in your code.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RecordHandlerProgress"
						}
					}
				},
				{
					"name": "GET Register Publisher",
					"value": "GET Register Publisher",
					"action": "GET Register Publisher",
					"description": "<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs\">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RegisterPublisher"
						}
					}
				},
				{
					"name": "POST Register Publisher",
					"value": "POST Register Publisher",
					"action": "POST Register Publisher",
					"description": "<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs\">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RegisterPublisher"
						}
					}
				},
				{
					"name": "GET Register Type",
					"value": "GET Register Type",
					"action": "GET Register Type",
					"description": "<p>Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes:</p> <ul> <li> <p>Validating the extension schema.</p> </li> <li> <p>Determining which handlers, if any, have been specified for the extension.</p> </li> <li> <p>Making the extension available for use in your account.</p> </li> </ul> <p>For more information about how to develop extensions and ready them for registration, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-types.html\">Creating Resource Providers</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per region. Use <a href=\"AWSCloudFormation/latest/APIReference/API_DeregisterType.html\">DeregisterType</a> to deregister specific extension versions if necessary.</p> <p>Once you have initiated a registration request using <code> <a>RegisterType</a> </code>, you can use <code> <a>DescribeTypeRegistration</a> </code> to monitor the progress of the registration request.</p> <p>Once you have registered a private extension in your account and region, use <a href=\"AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html\">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RegisterType"
						}
					}
				},
				{
					"name": "POST Register Type",
					"value": "POST Register Type",
					"action": "POST Register Type",
					"description": "<p>Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes:</p> <ul> <li> <p>Validating the extension schema.</p> </li> <li> <p>Determining which handlers, if any, have been specified for the extension.</p> </li> <li> <p>Making the extension available for use in your account.</p> </li> </ul> <p>For more information about how to develop extensions and ready them for registration, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-types.html\">Creating Resource Providers</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per region. Use <a href=\"AWSCloudFormation/latest/APIReference/API_DeregisterType.html\">DeregisterType</a> to deregister specific extension versions if necessary.</p> <p>Once you have initiated a registration request using <code> <a>RegisterType</a> </code>, you can use <code> <a>DescribeTypeRegistration</a> </code> to monitor the progress of the registration request.</p> <p>Once you have registered a private extension in your account and region, use <a href=\"AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html\">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RegisterType"
						}
					}
				},
				{
					"name": "GET Rollback Stack",
					"value": "GET Rollback Stack",
					"action": "GET Rollback Stack",
					"description": "<p>When specifying <code>RollbackStack</code>, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the <a>DescribeStacks</a> operation.</p> <p>Rolls back the specified stack to the last known stable state from <code>CREATE_FAILED</code> or <code>UPDATE_FAILED</code> stack statuses.</p> <p>This operation will delete a stack if it doesn't contain a last known stable state. A last known stable state includes any status in a <code>*_COMPLETE</code>. This includes the following stack statuses.</p> <ul> <li> <p> <code>CREATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_ROLLBACK_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_ROLLBACK_COMPLETE</code> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RollbackStack"
						}
					}
				},
				{
					"name": "POST Rollback Stack",
					"value": "POST Rollback Stack",
					"action": "POST Rollback Stack",
					"description": "<p>When specifying <code>RollbackStack</code>, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the <a>DescribeStacks</a> operation.</p> <p>Rolls back the specified stack to the last known stable state from <code>CREATE_FAILED</code> or <code>UPDATE_FAILED</code> stack statuses.</p> <p>This operation will delete a stack if it doesn't contain a last known stable state. A last known stable state includes any status in a <code>*_COMPLETE</code>. This includes the following stack statuses.</p> <ul> <li> <p> <code>CREATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_ROLLBACK_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_ROLLBACK_COMPLETE</code> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RollbackStack"
						}
					}
				},
				{
					"name": "GET Set Stack Policy",
					"value": "GET Set Stack Policy",
					"action": "GET Set Stack Policy",
					"description": "Sets a stack policy for a specified stack.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetStackPolicy"
						}
					}
				},
				{
					"name": "POST Set Stack Policy",
					"value": "POST Set Stack Policy",
					"action": "POST Set Stack Policy",
					"description": "Sets a stack policy for a specified stack.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetStackPolicy"
						}
					}
				},
				{
					"name": "GET Set Type Configuration",
					"value": "GET Set Type Configuration",
					"action": "GET Set Type Configuration",
					"description": "<p>Specifies the configuration data for a registered CloudFormation extension, in the given account and region.</p> <p>To view the current configuration data for an extension, refer to the <code>ConfigurationSchema</code> element of <a href=\"AWSCloudFormation/latest/APIReference/API_DescribeType.html\">DescribeType</a>. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p> <important> <p>It's strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more details on dynamic references, see <a href=\"https://docs.aws.amazon.com/\">Using dynamic references to specify template values</a> in the <i>CloudFormation User Guide</i>.</p> </important>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetTypeConfiguration"
						}
					}
				},
				{
					"name": "POST Set Type Configuration",
					"value": "POST Set Type Configuration",
					"action": "POST Set Type Configuration",
					"description": "<p>Specifies the configuration data for a registered CloudFormation extension, in the given account and region.</p> <p>To view the current configuration data for an extension, refer to the <code>ConfigurationSchema</code> element of <a href=\"AWSCloudFormation/latest/APIReference/API_DescribeType.html\">DescribeType</a>. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration\">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p> <important> <p>It's strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more details on dynamic references, see <a href=\"https://docs.aws.amazon.com/\">Using dynamic references to specify template values</a> in the <i>CloudFormation User Guide</i>.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetTypeConfiguration"
						}
					}
				},
				{
					"name": "GET Set Type Default Version",
					"value": "GET Set Type Default Version",
					"action": "GET Set Type Default Version",
					"description": "Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetTypeDefaultVersion"
						}
					}
				},
				{
					"name": "POST Set Type Default Version",
					"value": "POST Set Type Default Version",
					"action": "POST Set Type Default Version",
					"description": "Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetTypeDefaultVersion"
						}
					}
				},
				{
					"name": "GET Signal Resource",
					"value": "GET Signal Resource",
					"action": "GET Signal Resource",
					"description": "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SignalResource"
						}
					}
				},
				{
					"name": "POST Signal Resource",
					"value": "POST Signal Resource",
					"action": "POST Signal Resource",
					"description": "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SignalResource"
						}
					}
				},
				{
					"name": "GET Stop Stack Set Operation",
					"value": "GET Stop Stack Set Operation",
					"action": "GET Stop Stack Set Operation",
					"description": "Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=StopStackSetOperation"
						}
					}
				},
				{
					"name": "POST Stop Stack Set Operation",
					"value": "POST Stop Stack Set Operation",
					"action": "POST Stop Stack Set Operation",
					"description": "Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=StopStackSetOperation"
						}
					}
				},
				{
					"name": "GET Test Type",
					"value": "GET Test Type",
					"action": "GET Test Type",
					"description": "<p>Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry.</p> <ul> <li> <p>For resource types, this includes passing all contracts tests defined for the type.</p> </li> <li> <p>For modules, this includes determining if the module's model meets all necessary requirements.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-testing\">Testing your public extension prior to publishing</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>If you don't specify a version, CloudFormation uses the default version of the extension in your account and region for testing.</p> <p>To perform testing, CloudFormation assumes the execution role specified when the type was registered. For more information, see <a href=\"AWSCloudFormation/latest/APIReference/API_RegisterType.html\">RegisterType</a>.</p> <p>Once you've initiated testing on an extension using <code>TestType</code>, you can pass the returned <code>TypeVersionArn</code> into <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html\">DescribeType</a> to monitor the current test status and test status description for the extension.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html\">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=TestType"
						}
					}
				},
				{
					"name": "POST Test Type",
					"value": "POST Test Type",
					"action": "POST Test Type",
					"description": "<p>Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry.</p> <ul> <li> <p>For resource types, this includes passing all contracts tests defined for the type.</p> </li> <li> <p>For modules, this includes determining if the module's model meets all necessary requirements.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-testing\">Testing your public extension prior to publishing</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>If you don't specify a version, CloudFormation uses the default version of the extension in your account and region for testing.</p> <p>To perform testing, CloudFormation assumes the execution role specified when the type was registered. For more information, see <a href=\"AWSCloudFormation/latest/APIReference/API_RegisterType.html\">RegisterType</a>.</p> <p>Once you've initiated testing on an extension using <code>TestType</code>, you can pass the returned <code>TypeVersionArn</code> into <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html\">DescribeType</a> to monitor the current test status and test status description for the extension.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html\">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=TestType"
						}
					}
				},
				{
					"name": "GET Update Stack",
					"value": "GET Update Stack",
					"action": "GET Update Stack",
					"description": "<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html\">Updating a Stack</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateStack"
						}
					}
				},
				{
					"name": "POST Update Stack",
					"value": "POST Update Stack",
					"action": "POST Update Stack",
					"description": "<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html\">Updating a Stack</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateStack"
						}
					}
				},
				{
					"name": "GET Update Stack Instances",
					"value": "GET Update Stack Instances",
					"action": "GET Update Stack Instances",
					"description": "<p>Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region.</p> <p>You can only update stack instances in Amazon Web Services Regions and accounts where they already exist; to create additional stack instances, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateStackInstances.html\">CreateStackInstances</a>.</p> <p>During stack set updates, any parameters overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only update the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateStackInstances"
						}
					}
				},
				{
					"name": "POST Update Stack Instances",
					"value": "POST Update Stack Instances",
					"action": "POST Update Stack Instances",
					"description": "<p>Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region.</p> <p>You can only update stack instances in Amazon Web Services Regions and accounts where they already exist; to create additional stack instances, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateStackInstances.html\">CreateStackInstances</a>.</p> <p>During stack set updates, any parameters overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only update the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateStackInstances"
						}
					}
				},
				{
					"name": "GET Update Stack Set",
					"value": "GET Update Stack Set",
					"action": "GET Update Stack Set",
					"description": "<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateStackSet"
						}
					}
				},
				{
					"name": "POST Update Stack Set",
					"value": "POST Update Stack Set",
					"action": "POST Update Stack Set",
					"description": "<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateStackSet"
						}
					}
				},
				{
					"name": "GET Update Termination Protection",
					"value": "GET Update Termination Protection",
					"action": "GET Update Termination Protection",
					"description": "<p>Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html\">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p> <p>For <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html\">nested stacks</a>, termination protection is set on the root stack and can't be changed directly on the nested stack.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateTerminationProtection"
						}
					}
				},
				{
					"name": "POST Update Termination Protection",
					"value": "POST Update Termination Protection",
					"action": "POST Update Termination Protection",
					"description": "<p>Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html\">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p> <p>For <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html\">nested stacks</a>, termination protection is set on the root stack and can't be changed directly on the nested stack.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateTerminationProtection"
						}
					}
				},
				{
					"name": "GET Validate Template",
					"value": "GET Validate Template",
					"action": "GET Validate Template",
					"description": "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ValidateTemplate"
						}
					}
				},
				{
					"name": "POST Validate Template",
					"value": "POST Validate Template",
					"action": "POST Validate Template",
					"description": "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ValidateTemplate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /#Action=ActivateType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The extension type.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Public Type Arn",
			"name": "PublicTypeArn",
			"description": "<p>The Amazon Resource Name (ARN) of the public extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PublicTypeArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Publisher Id",
			"name": "PublisherId",
			"description": "<p>The ID of the extension publisher.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PublisherId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name Alias",
			"name": "TypeNameAlias",
			"description": "<p>An alias to assign to the public extension, in this account and region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.</p> <p>An extension alias must be unique within a given account and region. You can activate the same public resource multiple times in the same account and region, using different type name aliases.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeNameAlias",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Auto Update",
			"name": "AutoUpdate",
			"description": "<p>Whether to automatically update the extension in this account and region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated.</p> <p>The default is <code>true</code>.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "AutoUpdate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Logging Config",
			"name": "LoggingConfig",
			"description": "",
			"default": "{\n  \"LogGroupName\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoggingConfig",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Execution Role Arn",
			"name": "ExecutionRoleArn",
			"description": "The name of the IAM execution role to use to activate the extension.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExecutionRoleArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Version Bump",
			"name": "VersionBump",
			"description": "<p>Manually updates a previously-activated type to a new major or minor version, if available. You can also use this parameter to update the value of <code>AutoUpdate</code>.</p> <ul> <li> <p> <code>MAJOR</code>: CloudFormation updates the extension to the newest major version, if one is available.</p> </li> <li> <p> <code>MINOR</code>: CloudFormation updates the extension to the newest minor version, if one is available.</p> </li> </ul>",
			"default": "MAJOR",
			"type": "options",
			"options": [
				{
					"name": "MAJOR",
					"value": "MAJOR"
				},
				{
					"name": "MINOR",
					"value": "MINOR"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionBump",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Major Version",
			"name": "MajorVersion",
			"description": "<p>The major version of this extension you want to activate, if multiple major versions are available. The default is the latest major version. CloudFormation uses the latest available <i>minor</i> version of the major version selected.</p> <p>You can specify <code>MajorVersion</code> or <code>VersionBump</code>, but not both.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MajorVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ActivateType",
			"type": "options",
			"options": [
				{
					"name": "Activate Type",
					"value": "ActivateType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Activate Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ActivateType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ActivateType",
			"type": "options",
			"options": [
				{
					"name": "Activate Type",
					"value": "ActivateType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Activate Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ActivateType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Activate Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Activate Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=BatchDescribeTypeConfigurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "Type Configuration Identifiers",
			"name": "TypeConfigurationIdentifiers",
			"required": true,
			"description": "The list of identifiers for the desired extension configurations.",
			"default": "[\n  {\n    \"TypeConfigurationAlias\": {},\n    \"TypeConfigurationArn\": {},\n    \"Type\": {},\n    \"TypeName\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeConfigurationIdentifiers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "BatchDescribeTypeConfigurations",
			"type": "options",
			"options": [
				{
					"name": "Batch Describe Type Configurations",
					"value": "BatchDescribeTypeConfigurations"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=BatchDescribeTypeConfigurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "BatchDescribeTypeConfigurations",
			"type": "options",
			"options": [
				{
					"name": "Batch Describe Type Configurations",
					"value": "BatchDescribeTypeConfigurations"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=BatchDescribeTypeConfigurations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Batch Describe Type Configurations"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CancelUpdateStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or the unique stack ID that's associated with the stack.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "A unique identifier for this <code>CancelUpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to cancel an update on a stack with the same name. You might retry <code>CancelUpdateStack</code> requests to ensure that CloudFormation successfully received them.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CancelUpdateStack",
			"type": "options",
			"options": [
				{
					"name": "Cancel Update Stack",
					"value": "CancelUpdateStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CancelUpdateStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CancelUpdateStack",
			"type": "options",
			"options": [
				{
					"name": "Cancel Update Stack",
					"value": "CancelUpdateStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CancelUpdateStack<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Update Stack"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ContinueUpdateRollback",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "<p>The name or the unique ID of the stack that you want to continue rolling back.</p> <note> <p>Don't specify the name of a nested stack (a stack that was created by using the <code>AWS::CloudFormation::Stack</code> resource). Instead, use this operation on the parent stack (the stack that contains the <code>AWS::CloudFormation::Stack</code> resource).</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Role ARN",
			"name": "RoleARN",
			"description": "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to roll back the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Resources To Skip",
			"name": "ResourcesToSkip",
			"description": "<p>A list of the logical IDs of the resources that CloudFormation skips during the continue update rollback operation. You can specify only resources that are in the <code>UPDATE_FAILED</code> state because a rollback failed. You can't specify resources that are in the <code>UPDATE_FAILED</code> state for other reasons, for example, because an update was canceled. To check why a resource update failed, use the <a>DescribeStackResources</a> action, and view the resource status reason.</p> <important> <p>Specify this property to skip rolling back resources that CloudFormation can't successfully roll back. We recommend that you <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> troubleshoot</a> resources before skipping them. CloudFormation sets the status of the specified resources to <code>UPDATE_COMPLETE</code> and continues to roll back the stack. After the rollback is complete, the state of the skipped resources will be inconsistent with the state of the resources in the stack template. Before performing another stack update, you must update the stack or resources to be consistent with each other. If you don't, subsequent stack updates might fail, and the stack will become unrecoverable.</p> </important> <p>Specify the minimum number of resources required to successfully roll back your stack. For example, a failed resource update might cause dependent resources to fail. In this case, it might not be necessary to skip the dependent resources.</p> <p>To skip resources that are part of nested stacks, use the following format: <code>NestedStackName.ResourceLogicalID</code>. If you want to specify the logical ID of a stack resource (<code>Type: AWS::CloudFormation::Stack</code>) in the <code>ResourcesToSkip</code> list, then its corresponding embedded stack must be in one of the following states: <code>DELETE_IN_PROGRESS</code>, <code>DELETE_COMPLETE</code>, or <code>DELETE_FAILED</code>.</p> <note> <p>Don't confuse a child stack's name with its corresponding logical ID defined in the parent stack. For an example of a continue update rollback operation with nested stacks, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html#nested-stacks\">Using ResourcesToSkip to recover a nested stacks hierarchy</a>.</p> </note>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourcesToSkip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "A unique identifier for this <code>ContinueUpdateRollback</code> request. Specify this token if you plan to retry requests so that CloudFormationknows that you're not attempting to continue the rollback to a stack with the same name. You might retry <code>ContinueUpdateRollback</code> requests to ensure that CloudFormation successfully received them.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ContinueUpdateRollback",
			"type": "options",
			"options": [
				{
					"name": "Continue Update Rollback",
					"value": "ContinueUpdateRollback"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ContinueUpdateRollback",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ContinueUpdateRollback",
			"type": "options",
			"options": [
				{
					"name": "Continue Update Rollback",
					"value": "ContinueUpdateRollback"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ContinueUpdateRollback<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Continue Update Rollback"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or the unique ID of the stack for which you are creating a change set. CloudFormation generates the change set by comparing this stack's information with the information that you submit, such as a modified template or different parameter input values.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>A structure that contains the body of the revised template, with a minimum length of 1 byte and a maximum length of 51,200 bytes. CloudFormation generates the change set by comparing this template with the template of the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>The location of the file that contains the revised template. The URL must point to a template (max size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. CloudFormation generates the change set by comparing this template with the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Use Previous Template",
			"name": "UsePreviousTemplate",
			"description": "Whether to reuse the template that's associated with the stack to create the change set.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "UsePreviousTemplate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"description": "A list of <code>Parameter</code> structures that specify input parameters for the change set. For more information, see the <a>Parameter</a> data type.",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "Capabilities",
			"description": "<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don't specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html\"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html\"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html\">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html\"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html\"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html\"> AWS::IAM::User</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html\">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities\">Acknowledging IAM resources in CloudFormation templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html\">AWS::Include</a> and <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html\">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <note> <p>This capacity doesn't apply to creating change sets, and specifying it when creating change sets has no effect.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create or update the stack directly from the template using the <a>CreateStack</a> or <a>UpdateStack</a> action, and specifying this capability.</p> </note> <p>For more information about macros, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html\">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Capabilities",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Resource Types",
			"name": "ResourceTypes",
			"description": "<p>The template resource types that you have permissions to work with if you execute this change set, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn't include a resource type that you're updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for condition keys in IAM policies for CloudFormation. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html\">Controlling access with Identity and Access Management</a> in the CloudFormation User Guide.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Role ARN",
			"name": "RoleARN",
			"description": "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes when executing the change set. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Rollback Configuration",
			"name": "RollbackConfiguration",
			"description": "The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.",
			"default": "{\n  \"RollbackTriggers\": [\n    {\n      \"Arn\": {},\n      \"Type\": {}\n    }\n  ],\n  \"MonitoringTimeInMinutes\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RollbackConfiguration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Notification AR Ns",
			"name": "NotificationARNs",
			"description": "The Amazon Resource Names (ARNs) of Amazon Simple Notification Service (Amazon SNS) topics that CloudFormation associates with the stack. To remove all associated notification topics, specify an empty list.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "NotificationARNs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "Key-value pairs to associate with this stack. CloudFormation also propagates these tags to resources in the stack. You can specify a maximum of 50 tags.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Change Set Name",
			"name": "ChangeSetName",
			"required": true,
			"description": "<p>The name of the change set. The name must be unique among all change sets that are associated with the specified stack.</p> <p>A change set name can contain only alphanumeric, case sensitive characters, and hyphens. It must start with an alphabetical character and can't exceed 128 characters.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ChangeSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"description": "A unique identifier for this <code>CreateChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another change set with the same name. You might retry <code>CreateChangeSet</code> requests to ensure that CloudFormation successfully received them.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "A description to help you identify this change set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Change Set Type",
			"name": "ChangeSetType",
			"description": "<p>The type of change set operation. To create a change set for a new stack, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code>. To create a change set for an import operation, specify <code>IMPORT</code>.</p> <p>If you create a change set for a new stack, CloudFormation creates a stack with a unique stack ID, but no template or resources. The stack will be in the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-describing-stacks.html#d0e11995\"> <code>REVIEW_IN_PROGRESS</code> </a> state until you execute the change set.</p> <p>By default, CloudFormation specifies <code>UPDATE</code>. You can't use the <code>UPDATE</code> type to create a change set for a new stack or the <code>CREATE</code> type to create a change set for an existing stack.</p>",
			"default": "CREATE",
			"type": "options",
			"options": [
				{
					"name": "CREATE",
					"value": "CREATE"
				},
				{
					"name": "UPDATE",
					"value": "UPDATE"
				},
				{
					"name": "IMPORT",
					"value": "IMPORT"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ChangeSetType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Resources To Import",
			"name": "ResourcesToImport",
			"description": "The resources to import into your stack.",
			"default": "[\n  {\n    \"LogicalResourceId\": {},\n    \"ResourceIdentifier\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourcesToImport",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Include Nested Stacks",
			"name": "IncludeNestedStacks",
			"description": "Creates a change set for the all nested stacks specified in the template. The default behavior of this action is set to <code>False</code>. To include nested sets in a change set, specify <code>True</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeNestedStacks",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Create Change Set",
					"value": "CreateChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Create Change Set",
					"value": "CreateChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateChangeSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Change Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "<p>The name that's associated with the stack. The name must be unique in the Region in which you are creating the stack.</p> <note> <p>A stack name can contain only alphanumeric characters (case sensitive) and hyphens. It must start with an alphabetical character and can't be longer than 128 characters.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. For more information, go to the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"description": "A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html\">Parameter</a> data type.",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Disable Rollback",
			"name": "DisableRollback",
			"description": "<p>Set to <code>true</code> to disable rollback of the stack if stack creation failed. You can specify either <code>DisableRollback</code> or <code>OnFailure</code>, but not both.</p> <p>Default: <code>false</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DisableRollback",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Rollback Configuration",
			"name": "RollbackConfiguration",
			"description": "The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.",
			"default": "{\n  \"RollbackTriggers\": [\n    {\n      \"Arn\": {},\n      \"Type\": {}\n    }\n  ],\n  \"MonitoringTimeInMinutes\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RollbackConfiguration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Timeout In Minutes",
			"name": "TimeoutInMinutes",
			"description": "The amount of time that can pass before the stack status becomes CREATE_FAILED; if <code>DisableRollback</code> is not set or is set to <code>false</code>, the stack will be rolled back.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "TimeoutInMinutes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Notification AR Ns",
			"name": "NotificationARNs",
			"description": "The Amazon Simple Notification Service (Amazon SNS) topic ARNs to publish stack related events. You can find your Amazon SNS topic ARNs using the Amazon SNS console or your Command Line Interface (CLI).",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "NotificationARNs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "Capabilities",
			"description": "<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don't specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html\"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html\"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html\">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html\"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html\"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html\"> AWS::IAM::User</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html\">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities\">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html\">AWS::Include</a> and <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html\">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create the stack directly from the template using this capability.</p> <important> <p>You should only create stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html\">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Capabilities",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Resource Types",
			"name": "ResourceTypes",
			"description": "<p>The template resource types that you have permissions to work with for this create stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>. Use the following syntax to describe template resource types: <code>AWS::*</code> (for all Amazon Web Services resources), <code>Custom::*</code> (for all custom resources), <code>Custom::<i>logical_ID</i> </code> (for a specific custom resource), <code>AWS::<i>service_name</i>::*</code> (for all resources of a particular Amazon Web Services service), and <code>AWS::<i>service_name</i>::<i>resource_logical_ID</i> </code> (for a specific Amazon Web Services resource).</p> <p>If the list of resource types doesn't include a resource that you're creating, the stack creation fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html\">Controlling Access with Identity and Access Management</a>.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Role ARN",
			"name": "RoleARN",
			"description": "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to create the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "On Failure",
			"name": "OnFailure",
			"description": "<p>Determines what action will be taken if stack creation fails. This must be one of: <code>DO_NOTHING</code>, <code>ROLLBACK</code>, or <code>DELETE</code>. You can specify either <code>OnFailure</code> or <code>DisableRollback</code>, but not both.</p> <p>Default: <code>ROLLBACK</code> </p>",
			"default": "DO_NOTHING",
			"type": "options",
			"options": [
				{
					"name": "DO NOTHING",
					"value": "DO_NOTHING"
				},
				{
					"name": "ROLLBACK",
					"value": "ROLLBACK"
				},
				{
					"name": "DELETE",
					"value": "DELETE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "OnFailure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy Body",
			"name": "StackPolicyBody",
			"description": "Structure containing the stack policy body. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html\"> Prevent Updates to Stack Resources</a> in the <i>CloudFormation User Guide</i>. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy URL",
			"name": "StackPolicyURL",
			"description": "Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "Key-value pairs to associate with this stack. CloudFormation also propagates these tags to the resources created in the stack. A maximum number of 50 tags can be specified.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "<p>A unique identifier for this <code>CreateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create a stack with the same name. You might retry <code>CreateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Enable Termination Protection",
			"name": "EnableTerminationProtection",
			"description": "<p>Whether to enable termination protection on the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html\">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>. Termination protection is deactivated on stacks by default.</p> <p>For <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html\">nested stacks</a>, termination protection is set on the root stack and can't be changed directly on the nested stack.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnableTerminationProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStack",
			"type": "options",
			"options": [
				{
					"name": "Create Stack",
					"value": "CreateStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStack",
			"type": "options",
			"options": [
				{
					"name": "Create Stack",
					"value": "CreateStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateStack<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you want to create stack instances from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Accounts",
			"name": "Accounts",
			"description": "<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts that you want to create stack instances in the specified Region(s) for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Accounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Deployment Targets",
			"name": "DeploymentTargets",
			"description": "<p>[Service-managed permissions] The Organizations accounts for which to create stack instances in the specified Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
			"default": "{\n  \"Accounts\": [\n    null\n  ],\n  \"AccountsUrl\": {},\n  \"OrganizationalUnitIds\": {},\n  \"AccountFilterType\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeploymentTargets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Regions",
			"name": "Regions",
			"required": true,
			"description": "The names of one or more Amazon Web Services Regions where you want to create stack instances using the specified Amazon Web Services accounts.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Regions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Parameter Overrides",
			"name": "ParameterOverrides",
			"description": "<p>A list of stack set parameters whose values you want to override in the selected stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update the stack set template.</p>",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ParameterOverrides",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Operation Preferences",
			"name": "OperationPreferences",
			"description": "Preferences for how CloudFormation performs this stack set operation.",
			"default": "{\n  \"RegionOrder\": {},\n  \"FailureToleranceCount\": {},\n  \"FailureTolerancePercentage\": {},\n  \"MaxConcurrentCount\": {},\n  \"MaxConcurrentPercentage\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationPreferences",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"description": "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStackInstances",
			"type": "options",
			"options": [
				{
					"name": "Create Stack Instances",
					"value": "CreateStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStackInstances",
			"type": "options",
			"options": [
				{
					"name": "Create Stack Instances",
					"value": "CreateStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateStackInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "<p>The name to associate with the stack set. The name must be unique in the Region where you create your stack set.</p> <note> <p>A stack name can contain only alphanumeric characters (case-sensitive) and hyphens. It must start with an alphabetic character and can't be longer than 128 characters.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Id",
			"name": "StackId",
			"description": "The stack ID you are importing into a new stack set. Specify the Amazon Resource Name (ARN) of the stack.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"description": "The input parameters for the stack set template.",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "Capabilities",
			"description": "<p>In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for CloudFormation to create the stack set and related stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stack sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don't specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html\"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html\"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html\">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html\"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html\"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html\"> AWS::IAM::User</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html\">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities\">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must create the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To create the stack set directly, you must acknowledge this capability. For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html\">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions don't currently support the use of macros in templates. (This includes the <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html\">AWS::Include</a> and <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html\">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Capabilities",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.</p> <p>If you specify tags as part of a <code>CreateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you don't, the entire <code>CreateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not created.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Administration Role ARN",
			"name": "AdministrationRoleARN",
			"description": "<p>The Amazon Resource Name (ARN) of the IAM role to use to create this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs.html\">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AdministrationRoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Execution Role Name",
			"name": "ExecutionRoleName",
			"description": "<p>The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExecutionRoleName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Permission Model",
			"name": "PermissionModel",
			"description": "<p>Describes how the IAM roles required for stack set operations are created. By default, <code>SELF-MANAGED</code> is specified.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html\">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html\">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>",
			"default": "SERVICE_MANAGED",
			"type": "options",
			"options": [
				{
					"name": "SERVICE MANAGED",
					"value": "SERVICE_MANAGED"
				},
				{
					"name": "SELF MANAGED",
					"value": "SELF_MANAGED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "PermissionModel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Auto Deployment",
			"name": "AutoDeployment",
			"description": "Describes whether StackSets automatically deploys to Organizations accounts that are added to the target organization or organizational unit (OU). Specify only if <code>PermissionModel</code> is <code>SERVICE_MANAGED</code>.",
			"default": "{\n  \"RetainStacksOnAccountRemoval\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AutoDeployment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>To create a stack set with service-managed permissions while signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>To create a stack set with service-managed permissions while signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated admin in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul> <p>Stack sets with service-managed permissions are created in the management account, including stack sets that are created by delegated administrators.</p>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "<p>A unique identifier for this <code>CreateStackSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another stack set with the same name. You might retry <code>CreateStackSet</code> requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Managed Execution",
			"name": "ManagedExecution",
			"description": "Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ManagedExecution",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStackSet",
			"type": "options",
			"options": [
				{
					"name": "Create Stack Set",
					"value": "CreateStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStackSet",
			"type": "options",
			"options": [
				{
					"name": "Create Stack Set",
					"value": "CreateStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateStackSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Stack Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeactivateType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The type name of the extension, in this account and region. If you specified a type name alias when enabling the extension, use the type name alias.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The extension type.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "Arn",
			"description": "<p>The Amazon Resource Name (ARN) for the extension, in this account and region.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeactivateType",
			"type": "options",
			"options": [
				{
					"name": "Deactivate Type",
					"value": "DeactivateType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeactivateType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeactivateType",
			"type": "options",
			"options": [
				{
					"name": "Deactivate Type",
					"value": "DeactivateType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeactivateType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deactivate Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Change Set Name",
			"name": "ChangeSetName",
			"required": true,
			"description": "The name or Amazon Resource Name (ARN) of the change set that you want to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ChangeSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "If you specified the name of a change set to delete, specify the stack name or Amazon Resource Name (ARN) that's associated with it.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Delete Change Set",
					"value": "DeleteChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Delete Change Set",
					"value": "DeleteChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteChangeSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Change Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or the unique stack ID that's associated with the stack.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Retain Resources",
			"name": "RetainResources",
			"description": "<p>For stacks in the <code>DELETE_FAILED</code> state, a list of resource logical IDs that are associated with the resources you want to retain. During deletion, CloudFormation deletes the stack but doesn't delete the retained resources.</p> <p>Retaining resources is useful when you can't delete a resource, such as a non-empty S3 bucket, but you want to delete the stack.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RetainResources",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Role ARN",
			"name": "RoleARN",
			"description": "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to delete the stack. CloudFormation uses the role's credentials to make calls on your behalf.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "<p>A unique identifier for this <code>DeleteStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to delete a stack with the same name. You might retry <code>DeleteStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteStack",
			"type": "options",
			"options": [
				{
					"name": "Delete Stack",
					"value": "DeleteStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteStack",
			"type": "options",
			"options": [
				{
					"name": "Delete Stack",
					"value": "DeleteStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteStack<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you want to delete stack instances for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Accounts",
			"name": "Accounts",
			"description": "<p>[Self-managed permissions] The names of the Amazon Web Services accounts that you want to delete stack instances for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Accounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Deployment Targets",
			"name": "DeploymentTargets",
			"description": "<p>[Service-managed permissions] The Organizations accounts from which to delete stack instances.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
			"default": "{\n  \"Accounts\": [\n    null\n  ],\n  \"AccountsUrl\": {},\n  \"OrganizationalUnitIds\": {},\n  \"AccountFilterType\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeploymentTargets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Regions",
			"name": "Regions",
			"required": true,
			"description": "The Amazon Web Services Regions where you want to delete stack set instances.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Regions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Operation Preferences",
			"name": "OperationPreferences",
			"description": "Preferences for how CloudFormation performs this stack set operation.",
			"default": "{\n  \"RegionOrder\": {},\n  \"FailureToleranceCount\": {},\n  \"FailureTolerancePercentage\": {},\n  \"MaxConcurrentCount\": {},\n  \"MaxConcurrentPercentage\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationPreferences",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Retain Stacks",
			"name": "RetainStacks",
			"required": true,
			"description": "<p>Removes the stack instances from the specified stack set, but doesn't delete the stacks. You can't reassociate a retained stack or add an existing, saved stack to a new stack set.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options\">Stack set operation options</a>.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "RetainStacks",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"description": "<p>The unique identifier for this stack set operation.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You can retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteStackInstances",
			"type": "options",
			"options": [
				{
					"name": "Delete Stack Instances",
					"value": "DeleteStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteStackInstances",
			"type": "options",
			"options": [
				{
					"name": "Delete Stack Instances",
					"value": "DeleteStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteStackInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you're deleting. You can obtain this value by running <a>ListStackSets</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteStackSet",
			"type": "options",
			"options": [
				{
					"name": "Delete Stack Set",
					"value": "DeleteStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteStackSet",
			"type": "options",
			"options": [
				{
					"name": "Delete Stack Set",
					"value": "DeleteStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteStackSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Stack Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeregisterType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "Arn",
			"description": "<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Version Id",
			"name": "VersionId",
			"description": "The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeregisterType",
			"type": "options",
			"options": [
				{
					"name": "Deregister Type",
					"value": "DeregisterType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeregisterType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeregisterType",
			"type": "options",
			"options": [
				{
					"name": "Deregister Type",
					"value": "DeregisterType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeregisterType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Deregister Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeAccountLimits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string that identifies the next page of limits that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAccountLimits",
			"type": "options",
			"options": [
				{
					"name": "Describe Account Limits",
					"value": "DescribeAccountLimits"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAccountLimits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAccountLimits",
			"type": "options",
			"options": [
				{
					"name": "Describe Account Limits",
					"value": "DescribeAccountLimits"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAccountLimits<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Limits"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Change Set Name",
			"name": "ChangeSetName",
			"required": true,
			"description": "The name or Amazon Resource Name (ARN) of the change set that you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ChangeSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "If you specified the name of a change set, specify the stack name or ID (ARN) of the change set you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string (provided by the <a>DescribeChangeSet</a> response output) that identifies the next page of information that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Describe Change Set",
					"value": "DescribeChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Describe Change Set",
					"value": "DescribeChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeChangeSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeChangeSetHooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Change Set Name",
			"name": "ChangeSetName",
			"required": true,
			"description": "The name or Amazon Resource Name (ARN) of the change set that you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ChangeSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "If you specified the name of a change set, specify the stack name or stack ID (ARN) of the change set you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string, provided by the <code>DescribeChangeSetHooks</code> response output, that identifies the next page of information that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Logical Resource Id",
			"name": "LogicalResourceId",
			"description": "If specified, lists only the hooks related to the specified <code>LogicalResourceId</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LogicalResourceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeChangeSetHooks",
			"type": "options",
			"options": [
				{
					"name": "Describe Change Set Hooks",
					"value": "DescribeChangeSetHooks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeChangeSetHooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeChangeSetHooks",
			"type": "options",
			"options": [
				{
					"name": "Describe Change Set Hooks",
					"value": "DescribeChangeSetHooks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeChangeSetHooks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Change Set Hooks"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribePublisher",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "Publisher Id",
			"name": "PublisherId",
			"description": "<p>The ID of the extension publisher.</p> <p>If you don't supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PublisherId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribePublisher",
			"type": "options",
			"options": [
				{
					"name": "Describe Publisher",
					"value": "DescribePublisher"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribePublisher",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribePublisher",
			"type": "options",
			"options": [
				{
					"name": "Describe Publisher",
					"value": "DescribePublisher"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribePublisher<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Publisher"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackDriftDetectionStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "Stack Drift Detection Id",
			"name": "StackDriftDetectionId",
			"required": true,
			"description": "<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackDriftDetectionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackDriftDetectionStatus",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Drift Detection Status",
					"value": "DescribeStackDriftDetectionStatus"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackDriftDetectionStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackDriftDetectionStatus",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Drift Detection Status",
					"value": "DescribeStackDriftDetectionStatus"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackDriftDetectionStatus<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Drift Detection Status"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string that identifies the next page of events that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackEvents",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Events",
					"value": "DescribeStackEvents"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackEvents",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Events",
					"value": "DescribeStackEvents"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackEvents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Events"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or the unique stack ID of the stack set that you want to get stack instance information for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Stack Instance Account",
			"name": "StackInstanceAccount",
			"required": true,
			"description": "The ID of an Amazon Web Services account that's associated with this stack instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackInstanceAccount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Stack Instance Region",
			"name": "StackInstanceRegion",
			"required": true,
			"description": "The name of a Region that's associated with this stack instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackInstanceRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackInstance",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Instance",
					"value": "DescribeStackInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackInstance",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Instance",
					"value": "DescribeStackInstance"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackInstance<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Logical Resource Id",
			"name": "LogicalResourceId",
			"required": true,
			"description": "<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LogicalResourceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackResource",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Resource",
					"value": "DescribeStackResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackResource",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Resource",
					"value": "DescribeStackResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackResourceDrifts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name of the stack for which you want drift information.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Stack Resource Drift Status Filters",
			"name": "StackResourceDriftStatusFilters",
			"description": "<p>The resource drift status values to use as filters for the resource drift results returned.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackResourceDriftStatusFilters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string that identifies the next page of stack resource drift results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackResourceDrifts",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Resource Drifts",
					"value": "DescribeStackResourceDrifts"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackResourceDrifts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackResourceDrifts",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Resource Drifts",
					"value": "DescribeStackResourceDrifts"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackResourceDrifts<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resource Drifts"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p> <p>Required: Conditional. If you don't specify <code>StackName</code>, you must specify <code>PhysicalResourceId</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Logical Resource Id",
			"name": "LogicalResourceId",
			"description": "<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LogicalResourceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Physical Resource Id",
			"name": "PhysicalResourceId",
			"description": "<p>The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.</p> <p>For example, for an Amazon Elastic Compute Cloud (EC2) instance, <code>PhysicalResourceId</code> corresponds to the <code>InstanceId</code>. You can pass the EC2 <code>InstanceId</code> to <code>DescribeStackResources</code> to find which stack the instance belongs to and what other resources are part of the stack.</p> <p>Required: Conditional. If you don't specify <code>PhysicalResourceId</code>, you must specify <code>StackName</code>.</p> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PhysicalResourceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackResources",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Resources",
					"value": "DescribeStackResources"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackResources",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Resources",
					"value": "DescribeStackResources"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackResources<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set whose description you want.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackSet",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Set",
					"value": "DescribeStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackSet",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Set",
					"value": "DescribeStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStackSetOperation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or the unique stack ID of the stack set for the stack operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"required": true,
			"description": "The unique ID of the stack set operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackSetOperation",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Set Operation",
					"value": "DescribeStackSetOperation"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackSetOperation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStackSetOperation",
			"type": "options",
			"options": [
				{
					"name": "Describe Stack Set Operation",
					"value": "DescribeStackSetOperation"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStackSetOperation<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeStacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string that identifies the next page of stacks that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStacks",
			"type": "options",
			"options": [
				{
					"name": "Describe Stacks",
					"value": "DescribeStacks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeStacks",
			"type": "options",
			"options": [
				{
					"name": "Describe Stacks",
					"value": "DescribeStacks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeStacks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Stacks"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "Arn",
			"description": "<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Version Id",
			"name": "VersionId",
			"description": "<p>The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Publisher Id",
			"name": "PublisherId",
			"description": "<p>The publisher ID of the extension publisher.</p> <p>Extensions provided by Amazon Web Services are not assigned a publisher ID.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PublisherId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Public Version Number",
			"name": "PublicVersionNumber",
			"description": "The version number of a public third-party extension.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PublicVersionNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeType",
			"type": "options",
			"options": [
				{
					"name": "Describe Type",
					"value": "DescribeType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeType",
			"type": "options",
			"options": [
				{
					"name": "Describe Type",
					"value": "DescribeType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeTypeRegistration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "Registration Token",
			"name": "RegistrationToken",
			"required": true,
			"description": "<p>The identifier for this registration request.</p> <p>This registration token is generated by CloudFormation when you initiate a registration request using <code> <a>RegisterType</a> </code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RegistrationToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTypeRegistration",
			"type": "options",
			"options": [
				{
					"name": "Describe Type Registration",
					"value": "DescribeTypeRegistration"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTypeRegistration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeTypeRegistration",
			"type": "options",
			"options": [
				{
					"name": "Describe Type Registration",
					"value": "DescribeTypeRegistration"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeTypeRegistration<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Type Registration"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DetectStackDrift",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name of the stack for which you want to detect drift.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Logical Resource Ids",
			"name": "LogicalResourceIds",
			"description": "The logical names of any resources you want to use as filters.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "LogicalResourceIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DetectStackDrift",
			"type": "options",
			"options": [
				{
					"name": "Detect Stack Drift",
					"value": "DetectStackDrift"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DetectStackDrift",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DetectStackDrift",
			"type": "options",
			"options": [
				{
					"name": "Detect Stack Drift",
					"value": "DetectStackDrift"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DetectStackDrift<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Drift"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DetectStackResourceDrift",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name of the stack to which the resource belongs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Logical Resource Id",
			"name": "LogicalResourceId",
			"required": true,
			"description": "The logical name of the resource for which to return drift information.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LogicalResourceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DetectStackResourceDrift",
			"type": "options",
			"options": [
				{
					"name": "Detect Stack Resource Drift",
					"value": "DetectStackResourceDrift"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DetectStackResourceDrift",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DetectStackResourceDrift",
			"type": "options",
			"options": [
				{
					"name": "Detect Stack Resource Drift",
					"value": "DetectStackResourceDrift"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DetectStackResourceDrift<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Resource Drift"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DetectStackSetDrift",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name of the stack set on which to perform the drift detection operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Operation Preferences",
			"name": "OperationPreferences",
			"description": "",
			"default": "{\n  \"RegionOrder\": {},\n  \"FailureToleranceCount\": {},\n  \"FailureTolerancePercentage\": {},\n  \"MaxConcurrentCount\": {},\n  \"MaxConcurrentPercentage\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationPreferences",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"description": " <i>The ID of the stack set operation.</i> ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DetectStackSetDrift",
			"type": "options",
			"options": [
				{
					"name": "Detect Stack Set Drift",
					"value": "DetectStackSetDrift"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DetectStackSetDrift",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DetectStackSetDrift",
			"type": "options",
			"options": [
				{
					"name": "Detect Stack Set Drift",
					"value": "DetectStackSetDrift"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DetectStackSetDrift<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Detect Stack Set Drift"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=EstimateTemplateCost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must pass <code>TemplateBody</code> or <code>TemplateURL</code>. If both are passed, only <code>TemplateBody</code> is used.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>Location of file containing the template body. The URL must point to a template that's located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"description": "A list of <code>Parameter</code> structures that specify input parameters.",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "EstimateTemplateCost",
			"type": "options",
			"options": [
				{
					"name": "Estimate Template Cost",
					"value": "EstimateTemplateCost"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=EstimateTemplateCost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "EstimateTemplateCost",
			"type": "options",
			"options": [
				{
					"name": "Estimate Template Cost",
					"value": "EstimateTemplateCost"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=EstimateTemplateCost<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Estimate Template Cost"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ExecuteChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Change Set Name",
			"name": "ChangeSetName",
			"required": true,
			"description": "The name or Amazon Resource Name (ARN) of the change set that you want use to update the specified stack.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ChangeSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "If you specified the name of a change set, specify the stack name or Amazon Resource Name (ARN) that's associated with the change set you want to execute.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "A unique identifier for this <code>ExecuteChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to execute a change set to update a stack with the same name. You might retry <code>ExecuteChangeSet</code> requests to ensure that CloudFormation successfully received them.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Disable Rollback",
			"name": "DisableRollback",
			"description": "<p>Preserves the state of previously provisioned resources when an operation fails.</p> <p>Default: <code>True</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DisableRollback",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ExecuteChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Execute Change Set",
					"value": "ExecuteChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ExecuteChangeSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ExecuteChangeSet",
			"type": "options",
			"options": [
				{
					"name": "Execute Change Set",
					"value": "ExecuteChangeSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ExecuteChangeSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Execute Change Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetStackPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or unique stack ID that's associated with the stack whose policy you want to get.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetStackPolicy",
			"type": "options",
			"options": [
				{
					"name": "Get Stack Policy",
					"value": "GetStackPolicy"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetStackPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetStackPolicy",
			"type": "options",
			"options": [
				{
					"name": "Get Stack Policy",
					"value": "GetStackPolicy"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetStackPolicy<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template"
					]
				}
			}
		},
		{
			"displayName": "Change Set Name",
			"name": "ChangeSetName",
			"description": "The name or Amazon Resource Name (ARN) of a change set for which CloudFormation returns the associated template. If you specify a name, you must also specify the <code>StackName</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ChangeSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template"
					]
				}
			}
		},
		{
			"displayName": "Template Stage",
			"name": "TemplateStage",
			"description": "<p>For templates that include transforms, the stage of the template that CloudFormation returns. To get the user-submitted template, specify <code>Original</code>. To get the template after CloudFormation has processed all transforms, specify <code>Processed</code>.</p> <p>If the template doesn't include transforms, <code>Original</code> and <code>Processed</code> return the same template. By default, CloudFormation specifies <code>Processed</code>.</p>",
			"default": "Original",
			"type": "options",
			"options": [
				{
					"name": "Original",
					"value": "Original"
				},
				{
					"name": "Processed",
					"value": "Processed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateStage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetTemplate",
			"type": "options",
			"options": [
				{
					"name": "Get Template",
					"value": "GetTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetTemplate",
			"type": "options",
			"options": [
				{
					"name": "Get Template",
					"value": "GetTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetTemplate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetTemplateSummary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information about templates, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. For more information about templates, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"description": "<p>The name or the stack ID that's associated with the stack, which aren't always interchangeable. For running stacks, you can specify either the stack's name or its unique stack ID. For deleted stack, you must specify the unique stack ID.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"description": "<p>The name or unique ID of the stack set from which the stack was created.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetTemplateSummary",
			"type": "options",
			"options": [
				{
					"name": "Get Template Summary",
					"value": "GetTemplateSummary"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetTemplateSummary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetTemplateSummary",
			"type": "options",
			"options": [
				{
					"name": "Get Template Summary",
					"value": "GetTemplateSummary"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetTemplateSummary<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Template Summary"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ImportStacksToStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name of the stack set. The name must be unique in the Region where you create your stack set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Ids",
			"name": "StackIds",
			"description": "<p>The IDs of the stacks you are importing into a stack set. You import up to 10 stacks per stack set at a time.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Ids Url",
			"name": "StackIdsUrl",
			"description": "<p>The Amazon S3 URL which contains list of stack ids to be inputted.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackIdsUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Organizational Unit Ids",
			"name": "OrganizationalUnitIds",
			"description": "The list of OU ID's to which the stacks being imported has to be mapped as deployment target.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OrganizationalUnitIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Operation Preferences",
			"name": "OperationPreferences",
			"description": "",
			"default": "{\n  \"RegionOrder\": {},\n  \"FailureToleranceCount\": {},\n  \"FailureTolerancePercentage\": {},\n  \"MaxConcurrentCount\": {},\n  \"MaxConcurrentPercentage\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationPreferences",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"description": "A unique, user defined, identifier for the stack set operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>For service managed stack sets, specify <code>DELEGATED_ADMIN</code>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ImportStacksToStackSet",
			"type": "options",
			"options": [
				{
					"name": "Import Stacks To Stack Set",
					"value": "ImportStacksToStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ImportStacksToStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ImportStacksToStackSet",
			"type": "options",
			"options": [
				{
					"name": "Import Stacks To Stack Set",
					"value": "ImportStacksToStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ImportStacksToStackSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Import Stacks To Stack Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListChangeSets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or the Amazon Resource Name (ARN) of the stack for which you want to list change sets.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string (provided by the <a>ListChangeSets</a> response output) that identifies the next page of change sets that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListChangeSets",
			"type": "options",
			"options": [
				{
					"name": "List Change Sets",
					"value": "ListChangeSets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListChangeSets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListChangeSets",
			"type": "options",
			"options": [
				{
					"name": "List Change Sets",
					"value": "ListChangeSets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListChangeSets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Change Sets"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListExports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Exports"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string (provided by the <a>ListExports</a> response output) that identifies the next page of exported output values that you asked to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Exports"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListExports",
			"type": "options",
			"options": [
				{
					"name": "List Exports",
					"value": "ListExports"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Exports"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Exports"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Exports"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListExports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Exports"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Exports"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListExports",
			"type": "options",
			"options": [
				{
					"name": "List Exports",
					"value": "ListExports"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Exports"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Exports"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListExports<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Exports"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Exports"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListImports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Imports"
					]
				}
			}
		},
		{
			"displayName": "Export Name",
			"name": "ExportName",
			"required": true,
			"description": "The name of the exported output value. CloudFormation returns the stack names that are importing this value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExportName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Imports"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string (provided by the <a>ListImports</a> response output) that identifies the next page of stacks that are importing the specified exported output value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Imports"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListImports",
			"type": "options",
			"options": [
				{
					"name": "List Imports",
					"value": "ListImports"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Imports"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Imports"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Imports"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListImports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Imports"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Imports"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListImports",
			"type": "options",
			"options": [
				{
					"name": "List Imports",
					"value": "ListImports"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Imports"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Imports"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListImports<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Imports"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Imports"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you want to list stack instances for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "If the previous request didn't return all the remaining results, the response's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "The filter to apply to stack instances",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Stack Instance Account",
			"name": "StackInstanceAccount",
			"description": "The name of the Amazon Web Services account that you want to list stack instances for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackInstanceAccount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Stack Instance Region",
			"name": "StackInstanceRegion",
			"description": "The name of the Region where you want to list stack instances.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackInstanceRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackInstances",
			"type": "options",
			"options": [
				{
					"name": "List Stack Instances",
					"value": "ListStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackInstances",
			"type": "options",
			"options": [
				{
					"name": "List Stack Instances",
					"value": "ListStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListStackResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string that identifies the next page of stack resources that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackResources",
			"type": "options",
			"options": [
				{
					"name": "List Stack Resources",
					"value": "ListStackResources"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackResources",
			"type": "options",
			"options": [
				{
					"name": "List Stack Resources",
					"value": "ListStackResources"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackResources<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Resources"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListStackSetOperationResults",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you want to get operation results for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"required": true,
			"description": "The ID of the stack set operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "If the previous request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "The filter to apply to operation results.",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackSetOperationResults",
			"type": "options",
			"options": [
				{
					"name": "List Stack Set Operation Results",
					"value": "ListStackSetOperationResults"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackSetOperationResults",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackSetOperationResults",
			"type": "options",
			"options": [
				{
					"name": "List Stack Set Operation Results",
					"value": "ListStackSetOperationResults"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackSetOperationResults<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operation Results"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListStackSetOperations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you want to get operation summaries for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperations</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackSetOperations",
			"type": "options",
			"options": [
				{
					"name": "List Stack Set Operations",
					"value": "ListStackSetOperations"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackSetOperations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackSetOperations",
			"type": "options",
			"options": [
				{
					"name": "List Stack Set Operations",
					"value": "ListStackSetOperations"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackSetOperations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Set Operations"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListStackSets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSets</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "The status of the stack sets that you want to get summary information about.",
			"default": "ACTIVE",
			"type": "options",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "DELETED",
					"value": "DELETED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackSets",
			"type": "options",
			"options": [
				{
					"name": "List Stack Sets",
					"value": "ListStackSets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackSets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStackSets",
			"type": "options",
			"options": [
				{
					"name": "List Stack Sets",
					"value": "ListStackSets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStackSets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stack Sets"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListStacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "A string that identifies the next page of stacks that you want to retrieve.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Stack Status Filter",
			"name": "StackStatusFilter",
			"description": "Stack status to use as a filter. Specify one or more stack status codes to list only stacks with the specified status codes. For a complete list of stack status codes, see the <code>StackStatus</code> parameter of the <a>Stack</a> data type.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackStatusFilter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStacks",
			"type": "options",
			"options": [
				{
					"name": "List Stacks",
					"value": "ListStacks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Stacks"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListStacks",
			"type": "options",
			"options": [
				{
					"name": "List Stacks",
					"value": "ListStacks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stacks"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListStacks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Stacks"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListTypeRegistrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Type Arn",
			"name": "TypeArn",
			"description": "<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Registration Status Filter",
			"name": "RegistrationStatusFilter",
			"description": "<p>The current status of the extension registration request.</p> <p>The default is <code>IN_PROGRESS</code>.</p>",
			"default": "COMPLETE",
			"type": "options",
			"options": [
				{
					"name": "COMPLETE",
					"value": "COMPLETE"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "RegistrationStatusFilter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTypeRegistrations",
			"type": "options",
			"options": [
				{
					"name": "List Type Registrations",
					"value": "ListTypeRegistrations"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTypeRegistrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTypeRegistrations",
			"type": "options",
			"options": [
				{
					"name": "List Type Registrations",
					"value": "ListTypeRegistrations"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTypeRegistrations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Registrations"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListTypeVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The kind of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "Arn",
			"description": "<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Deprecated Status",
			"name": "DeprecatedStatus",
			"description": "<p>The deprecation status of the extension versions that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension version is registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension version has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>The default is <code>LIVE</code>.</p>",
			"default": "LIVE",
			"type": "options",
			"options": [
				{
					"name": "LIVE",
					"value": "LIVE"
				},
				{
					"name": "DEPRECATED",
					"value": "DEPRECATED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "DeprecatedStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Publisher Id",
			"name": "PublisherId",
			"description": "<p>The publisher ID of the extension publisher.</p> <p>Extensions published by Amazon aren't assigned a publisher ID.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PublisherId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTypeVersions",
			"type": "options",
			"options": [
				{
					"name": "List Type Versions",
					"value": "ListTypeVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTypeVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTypeVersions",
			"type": "options",
			"options": [
				{
					"name": "List Type Versions",
					"value": "ListTypeVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTypeVersions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Type Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Visibility",
			"name": "Visibility",
			"description": "<p>The scope at which the extensions are visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: Extensions that are visible and usable within this account and region. This includes:</p> <ul> <li> <p>Private extensions you have registered in this account and region.</p> </li> <li> <p>Public extensions that you have activated in this account and region.</p> </li> </ul> </li> <li> <p> <code>PUBLIC</code>: Extensions that are publicly visible and available to be activated within any Amazon Web Services account. This includes extensions from Amazon Web Services, in addition to third-party publishers.</p> </li> </ul> <p>The default is <code>PRIVATE</code>.</p>",
			"default": "PUBLIC",
			"type": "options",
			"options": [
				{
					"name": "PUBLIC",
					"value": "PUBLIC"
				},
				{
					"name": "PRIVATE",
					"value": "PRIVATE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Visibility",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Type",
			"name": "ProvisioningType",
			"description": "<p>For resource types, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include create, read, and delete handlers, and therefore can't actually be provisioned.</p> </li> </ul> <p>The default is <code>FULLY_MUTABLE</code>.</p>",
			"default": "NON_PROVISIONABLE",
			"type": "options",
			"options": [
				{
					"name": "NON PROVISIONABLE",
					"value": "NON_PROVISIONABLE"
				},
				{
					"name": "IMMUTABLE",
					"value": "IMMUTABLE"
				},
				{
					"name": "FULLY MUTABLE",
					"value": "FULLY_MUTABLE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ProvisioningType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Deprecated Status",
			"name": "DeprecatedStatus",
			"description": "<p>The deprecation status of the extension that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is registered for use in CloudFormation operations.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul>",
			"default": "LIVE",
			"type": "options",
			"options": [
				{
					"name": "LIVE",
					"value": "LIVE"
				},
				{
					"name": "DEPRECATED",
					"value": "DEPRECATED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "DeprecatedStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "The type of extension.",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "<p>Filter criteria to use in determining which extensions to return.</p> <p>Filters must be compatible with <code>Visibility</code> to return valid results. For example, specifying <code>AWS_TYPES</code> for <code>Category</code> and <code>PRIVATE</code> for <code>Visibility</code> returns an empty list of types, but specifying <code>PUBLIC</code> for <code>Visibility</code> returns the desired list.</p>",
			"default": "{\n  \"PublisherId\": {},\n  \"TypeNamePrefix\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTypes",
			"type": "options",
			"options": [
				{
					"name": "List Types",
					"value": "ListTypes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Types"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Types"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTypes",
			"type": "options",
			"options": [
				{
					"name": "List Types",
					"value": "ListTypes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Types"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Types"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTypes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Types"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PublishType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The type of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "Arn",
			"description": "<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Public Version Number",
			"name": "PublicVersionNumber",
			"description": "<p>The version number to assign to this version of the extension.</p> <p>Use the following format, and adhere to semantic versioning when assigning a version number to your extension:</p> <p> <code>MAJOR.MINOR.PATCH</code> </p> <p>For more information, see <a href=\"https://semver.org/\">Semantic Versioning 2.0.0</a>.</p> <p>If you don't specify a version number, CloudFormation increments the version number by one minor version release.</p> <p>You cannot specify a version number the first time you publish a type. CloudFormation automatically sets the first version number to be <code>1.0.0</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PublicVersionNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PublishType",
			"type": "options",
			"options": [
				{
					"name": "Publish Type",
					"value": "PublishType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Publish Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PublishType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PublishType",
			"type": "options",
			"options": [
				{
					"name": "Publish Type",
					"value": "PublishType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Publish Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PublishType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Publish Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Publish Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RecordHandlerProgress",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "BearerToken",
			"required": true,
			"description": "Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "BearerToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Operation Status",
			"name": "OperationStatus",
			"required": true,
			"description": "Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>.",
			"default": "PENDING",
			"type": "options",
			"options": [
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "SUCCESS",
					"value": "SUCCESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Current Operation Status",
			"name": "CurrentOperationStatus",
			"description": "Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>.",
			"default": "PENDING",
			"type": "options",
			"options": [
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "SUCCESS",
					"value": "SUCCESS"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CurrentOperationStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Status Message",
			"name": "StatusMessage",
			"description": "Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StatusMessage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Error Code",
			"name": "ErrorCode",
			"description": "Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>.",
			"default": "NotUpdatable",
			"type": "options",
			"options": [
				{
					"name": "Not Updatable",
					"value": "NotUpdatable"
				},
				{
					"name": "Invalid Request",
					"value": "InvalidRequest"
				},
				{
					"name": "Access Denied",
					"value": "AccessDenied"
				},
				{
					"name": "Invalid Credentials",
					"value": "InvalidCredentials"
				},
				{
					"name": "Already Exists",
					"value": "AlreadyExists"
				},
				{
					"name": "Not Found",
					"value": "NotFound"
				},
				{
					"name": "Resource Conflict",
					"value": "ResourceConflict"
				},
				{
					"name": "Throttling",
					"value": "Throttling"
				},
				{
					"name": "Service Limit Exceeded",
					"value": "ServiceLimitExceeded"
				},
				{
					"name": "Not Stabilized",
					"value": "NotStabilized"
				},
				{
					"name": "General Service Exception",
					"value": "GeneralServiceException"
				},
				{
					"name": "Service Internal Error",
					"value": "ServiceInternalError"
				},
				{
					"name": "Network Failure",
					"value": "NetworkFailure"
				},
				{
					"name": "Internal Failure",
					"value": "InternalFailure"
				},
				{
					"name": "Invalid Type Configuration",
					"value": "InvalidTypeConfiguration"
				},
				{
					"name": "Handler Internal Failure",
					"value": "HandlerInternalFailure"
				},
				{
					"name": "Non Compliant",
					"value": "NonCompliant"
				},
				{
					"name": "Unknown",
					"value": "Unknown"
				},
				{
					"name": "Unsupported Target",
					"value": "UnsupportedTarget"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ErrorCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Resource Model",
			"name": "ResourceModel",
			"description": "Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceModel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "Reserved for use by the <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html\">CloudFormation CLI</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RecordHandlerProgress",
			"type": "options",
			"options": [
				{
					"name": "Record Handler Progress",
					"value": "RecordHandlerProgress"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RecordHandlerProgress",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RecordHandlerProgress",
			"type": "options",
			"options": [
				{
					"name": "Record Handler Progress",
					"value": "RecordHandlerProgress"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RecordHandlerProgress<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Record Handler Progress"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RegisterPublisher",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Accept Terms And Conditions",
			"name": "AcceptTermsAndConditions",
			"description": "<p>Whether you accept the <a href=\"https://cloudformation-registry-documents.s3.amazonaws.com/Terms_and_Conditions_for_AWS_CloudFormation_Registry_Publishers.pdf\">Terms and Conditions</a> for publishing extensions in the CloudFormation registry. You must accept the terms and conditions in order to register to publish public extensions to the CloudFormation registry.</p> <p>The default is <code>false</code>.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "AcceptTermsAndConditions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Connection Arn",
			"name": "ConnectionArn",
			"description": "<p>If you are using a Bitbucket or GitHub account for identity verification, the Amazon Resource Name (ARN) for your connection to that account.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs\">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ConnectionArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RegisterPublisher",
			"type": "options",
			"options": [
				{
					"name": "Register Publisher",
					"value": "RegisterPublisher"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RegisterPublisher",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RegisterPublisher",
			"type": "options",
			"options": [
				{
					"name": "Register Publisher",
					"value": "RegisterPublisher"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RegisterPublisher<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Publisher"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RegisterType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "The kind of extension.",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"required": true,
			"description": "<p>The name of the extension being registered.</p> <p>We suggest that extension names adhere to the following patterns:</p> <ul> <li> <p>For resource types, <i>company_or_organization</i>::<i>service</i>::<i>type</i>.</p> </li> <li> <p>For modules, <i>company_or_organization</i>::<i>service</i>::<i>type</i>::MODULE.</p> </li> <li> <p>For hooks, <i>MyCompany</i>::<i>Testing</i>::<i>MyTestHook</i>.</p> </li> </ul> <note> <p>The following organization namespaces are reserved and can't be used in your extension names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Schema Handler Package",
			"name": "SchemaHandlerPackage",
			"required": true,
			"description": "<p>A URL to the S3 bucket containing the extension project package that contains the necessary files for the extension you want to register.</p> <p>For information about generating a schema handler package for the extension you want to register, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-cli-submit.html\">submit</a> in the <i>CloudFormation CLI User Guide</i>.</p> <note> <p>The user registering the extension must be able to access the package in the S3 bucket. That's, the user needs to have <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html\">GetObject</a> permissions for the schema handler package. For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html\">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Identity and Access Management User Guide</i>.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SchemaHandlerPackage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Logging Config",
			"name": "LoggingConfig",
			"description": "Specifies logging configuration information for an extension.",
			"default": "{\n  \"LogGroupName\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "LoggingConfig",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Execution Role Arn",
			"name": "ExecutionRoleArn",
			"description": "<p>The Amazon Resource Name (ARN) of the IAM role for CloudFormation to assume when invoking the extension.</p> <p>For CloudFormation to assume the specified execution role, the role must contain a trust relationship with the CloudFormation service principle (<code>resources.cloudformation.amazonaws.com</code>). For more information about adding trust relationships, see <a href=\"IAM/latest/UserGuide/roles-managingrole-editing-console.html#roles-managingrole_edit-trust-policy\">Modifying a role trust policy</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>If your extension calls Amazon Web Services APIs in any of its handlers, you must create an <i> <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html\">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. When CloudFormation needs to invoke the resource type handler, CloudFormation assumes this execution role to create a temporary session token, which it then passes to the resource type handler, thereby supplying your resource type with the appropriate credentials.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExecutionRoleArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "A unique identifier that acts as an idempotency key for this registration request. Specifying a client request token prevents CloudFormation from generating more than one version of an extension from the same registration request, even if the request is submitted multiple times.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RegisterType",
			"type": "options",
			"options": [
				{
					"name": "Register Type",
					"value": "RegisterType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Register Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RegisterType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RegisterType",
			"type": "options",
			"options": [
				{
					"name": "Register Type",
					"value": "RegisterType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RegisterType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Register Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RollbackStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name that's associated with the stack.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Role ARN",
			"name": "RoleARN",
			"description": "The Amazon Resource Name (ARN) of an Identity and Access Management role that CloudFormation assumes to rollback the stack.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "A unique identifier for this <code>RollbackStack</code> request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RollbackStack",
			"type": "options",
			"options": [
				{
					"name": "Rollback Stack",
					"value": "RollbackStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RollbackStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RollbackStack",
			"type": "options",
			"options": [
				{
					"name": "Rollback Stack",
					"value": "RollbackStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RollbackStack<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rollback Stack"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetStackPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or unique stack ID that you want to associate a policy with.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy Body",
			"name": "StackPolicyBody",
			"description": "Structure containing the stack policy body. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html\"> Prevent updates to stack resources</a> in the CloudFormation User Guide. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy URL",
			"name": "StackPolicyURL",
			"description": "Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an Amazon S3 bucket in the same Amazon Web Services Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetStackPolicy",
			"type": "options",
			"options": [
				{
					"name": "Set Stack Policy",
					"value": "SetStackPolicy"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetStackPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetStackPolicy",
			"type": "options",
			"options": [
				{
					"name": "Set Stack Policy",
					"value": "SetStackPolicy"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetStackPolicy<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Stack Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetTypeConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Type Arn",
			"name": "TypeArn",
			"description": "<p>The Amazon Resource Name (ARN) for the extension, in this account and region.</p> <p>For public extensions, this will be the ARN assigned when you <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html\">activate the type</a> in this account and region. For private extensions, this will be the ARN assigned when you <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html\">register the type</a> in this account and region.</p> <p>Do not include the extension versions suffix at the end of the ARN. You can set the configuration for an extension, but not for a specific extension version.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "Configuration",
			"required": true,
			"description": "<p>The configuration data for the extension, in this account and region.</p> <p>The configuration data must be formatted as JSON, and validate against the schema returned in the <code>ConfigurationSchema</code> response element of <a href=\"AWSCloudFormation/latest/APIReference/API_DescribeType.html\">API_DescribeType</a>. For more information, see <a href=\"https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-model.html#resource-type-howto-configuration\">Defining account-level configuration data for an extension</a> in the <i>CloudFormation CLI User Guide</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Configuration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Configuration Alias",
			"name": "ConfigurationAlias",
			"description": "<p>An alias by which to refer to this extension configuration data.</p> <p>Conditional: Specifying a configuration alias is required when setting a configuration for a resource type extension.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ConfigurationAlias",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The type of extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetTypeConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Set Type Configuration",
					"value": "SetTypeConfiguration"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetTypeConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetTypeConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Set Type Configuration",
					"value": "SetTypeConfiguration"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetTypeConfiguration<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Configuration"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetTypeDefaultVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "Arn",
			"description": "<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Version Id",
			"name": "VersionId",
			"description": "The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetTypeDefaultVersion",
			"type": "options",
			"options": [
				{
					"name": "Set Type Default Version",
					"value": "SetTypeDefaultVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetTypeDefaultVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetTypeDefaultVersion",
			"type": "options",
			"options": [
				{
					"name": "Set Type Default Version",
					"value": "SetTypeDefaultVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetTypeDefaultVersion<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Type Default Version"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SignalResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The stack name or unique stack ID that includes the resource that you want to signal.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Logical Resource Id",
			"name": "LogicalResourceId",
			"required": true,
			"description": "The logical ID of the resource that you want to signal. The logical ID is the name of the resource that given in the template.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LogicalResourceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Unique Id",
			"name": "UniqueId",
			"required": true,
			"description": "A unique ID of the signal. When you signal Amazon EC2 instances or Auto Scaling groups, specify the instance ID that you are signaling as the unique ID. If you send multiple signals to a single resource (such as signaling a wait condition), each signal requires a different unique ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "UniqueId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"required": true,
			"description": "The status of the signal, which is either success or failure. A failure signal causes CloudFormation to immediately fail the stack creation or update.",
			"default": "SUCCESS",
			"type": "options",
			"options": [
				{
					"name": "SUCCESS",
					"value": "SUCCESS"
				},
				{
					"name": "FAILURE",
					"value": "FAILURE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SignalResource",
			"type": "options",
			"options": [
				{
					"name": "Signal Resource",
					"value": "SignalResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SignalResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SignalResource",
			"type": "options",
			"options": [
				{
					"name": "Signal Resource",
					"value": "SignalResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SignalResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Signal Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=StopStackSetOperation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you want to stop the operation for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"required": true,
			"description": "The ID of the stack operation.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StopStackSetOperation",
			"type": "options",
			"options": [
				{
					"name": "Stop Stack Set Operation",
					"value": "StopStackSetOperation"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StopStackSetOperation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StopStackSetOperation",
			"type": "options",
			"options": [
				{
					"name": "Stop Stack Set Operation",
					"value": "StopStackSetOperation"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StopStackSetOperation<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Stack Set Operation"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=TestType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "Arn",
			"description": "<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"description": "<p>The type of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "RESOURCE",
			"type": "options",
			"options": [
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "MODULE",
					"value": "MODULE"
				},
				{
					"name": "HOOK",
					"value": "HOOK"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Type Name",
			"name": "TypeName",
			"description": "<p>The name of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TypeName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Version Id",
			"name": "VersionId",
			"description": "<p>The version of the extension to test.</p> <p>You can specify the version id with either <code>Arn</code>, or with <code>TypeName</code> and <code>Type</code>.</p> <p>If you don't specify a version, CloudFormation uses the default version of the extension in this account and region for testing.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Log Delivery Bucket",
			"name": "LogDeliveryBucket",
			"description": "<p>The S3 bucket to which CloudFormation delivers the contract test execution logs.</p> <p>CloudFormation delivers the logs by the time contract testing has completed and the extension has been assigned a test type status of <code>PASSED</code> or <code>FAILED</code>.</p> <p>The user calling <code>TestType</code> must be able to access items in the specified S3 bucket. Specifically, the user needs the following permissions:</p> <ul> <li> <p> <code>GetObject</code> </p> </li> <li> <p> <code>PutObject</code> </p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html\">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LogDeliveryBucket",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "TestType",
			"type": "options",
			"options": [
				{
					"name": "Test Type",
					"value": "TestType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Test Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=TestType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Test Type"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "TestType",
			"type": "options",
			"options": [
				{
					"name": "Test Type",
					"value": "TestType"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Test Type"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Test Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=TestType<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Test Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Test Type"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or unique stack ID of the stack to update.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>Location of file containing the template body. The URL must point to a template that's located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Use Previous Template",
			"name": "UsePreviousTemplate",
			"description": "<p>Reuse the existing template that is associated with the stack that you are updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "UsePreviousTemplate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy During Update Body",
			"name": "StackPolicyDuringUpdateBody",
			"description": "<p>Structure containing the temporary overriding stack policy body. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyDuringUpdateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy During Update URL",
			"name": "StackPolicyDuringUpdateURL",
			"description": "<p>Location of a file containing the temporary overriding stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyDuringUpdateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"description": "A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html\">Parameter</a> data type.",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "Capabilities",
			"description": "<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don't specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html\"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html\"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html\">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html\"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html\"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html\"> AWS::IAM::User</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html\">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities\">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually updating the stack. If your stack template contains one or more macros, and you choose to update a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html\">AWS::Include</a> and <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html\">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to update a stack from a stack template that contains macros <i>and</i> nested stacks, you must update the stack directly from the template using this capability.</p> <important> <p>You should only update stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html\">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Capabilities",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Resource Types",
			"name": "ResourceTypes",
			"description": "<p>The template resource types that you have permissions to work with for this update stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn't include a resource that you're updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html\">Controlling Access with Identity and Access Management</a>.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Role ARN",
			"name": "RoleARN",
			"description": "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to update the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Rollback Configuration",
			"name": "RollbackConfiguration",
			"description": "The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.",
			"default": "{\n  \"RollbackTriggers\": [\n    {\n      \"Arn\": {},\n      \"Type\": {}\n    }\n  ],\n  \"MonitoringTimeInMinutes\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RollbackConfiguration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy Body",
			"name": "StackPolicyBody",
			"description": "<p>Structure containing a new stack policy body. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack Policy URL",
			"name": "StackPolicyURL",
			"description": "<p>Location of a file containing the updated stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackPolicyURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Notification AR Ns",
			"name": "NotificationARNs",
			"description": "Amazon Simple Notification Service topic Amazon Resource Names (ARNs) that CloudFormation associates with the stack. Specify an empty list to remove all notification topics.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "NotificationARNs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>Key-value pairs to associate with this stack. CloudFormation also propagates these tags to supported resources in the stack. You can specify a maximum number of 50 tags.</p> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags. If you specify an empty value, CloudFormation removes all associated tags.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Disable Rollback",
			"name": "DisableRollback",
			"description": "<p>Preserve the state of previously provisioned resources when an operation fails.</p> <p>Default: <code>False</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DisableRollback",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"description": "<p>A unique identifier for this <code>UpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to update a stack with the same name. You might retry <code>UpdateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateStack",
			"type": "options",
			"options": [
				{
					"name": "Update Stack",
					"value": "UpdateStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateStack",
			"type": "options",
			"options": [
				{
					"name": "Update Stack",
					"value": "UpdateStack"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateStack<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set associated with the stack instances.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Accounts",
			"name": "Accounts",
			"description": "<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts for which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Accounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Deployment Targets",
			"name": "DeploymentTargets",
			"description": "<p>[Service-managed permissions] The Organizations accounts for which you want to update parameter values for stack instances. If your update targets OUs, the overridden parameter values only apply to the accounts that are currently in the target OUs and their child OUs. Accounts added to the target OUs and their child OUs in the future won't use the overridden values.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
			"default": "{\n  \"Accounts\": [\n    null\n  ],\n  \"AccountsUrl\": {},\n  \"OrganizationalUnitIds\": {},\n  \"AccountFilterType\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeploymentTargets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Regions",
			"name": "Regions",
			"required": true,
			"description": "The names of one or more Amazon Web Services Regions in which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Regions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Parameter Overrides",
			"name": "ParameterOverrides",
			"description": "<p>A list of input parameters whose values you want to update for the specified stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance update operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <code>UpdateStackSet</code> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ParameterOverrides",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Operation Preferences",
			"name": "OperationPreferences",
			"description": "Preferences for how CloudFormation performs this stack set operation.",
			"default": "{\n  \"RegionOrder\": {},\n  \"FailureToleranceCount\": {},\n  \"FailureTolerancePercentage\": {},\n  \"MaxConcurrentCount\": {},\n  \"MaxConcurrentPercentage\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationPreferences",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"description": "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateStackInstances",
			"type": "options",
			"options": [
				{
					"name": "Update Stack Instances",
					"value": "UpdateStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateStackInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateStackInstances",
			"type": "options",
			"options": [
				{
					"name": "Update Stack Instances",
					"value": "UpdateStackInstances"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateStackInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Stack Set Name",
			"name": "StackSetName",
			"required": true,
			"description": "The name or unique ID of the stack set that you want to update.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackSetName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "A brief description of updates that you are making.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Use Previous Template",
			"name": "UsePreviousTemplate",
			"description": "<p>Use the existing template that's associated with the stack set that you're updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "UsePreviousTemplate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"description": "A list of input parameters for the stack set template.",
			"default": "[\n  {\n    \"ParameterValue\": {},\n    \"UsePreviousValue\": {},\n    \"ResolvedValue\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "Capabilities",
			"description": "<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack set and its associated stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don't specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html\"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html\"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html\"> AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html\"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html\"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html\"> AWS::IAM::User</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html\"> AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities\">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must update the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To update the stack set directly, you must acknowledge this capability. For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html\">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions do not currently support the use of macros in templates. (This includes the <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html\">AWS::Include</a> and <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html\">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Capabilities",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. You can specify a maximum number of 50 tags.</p> <p>If you specify tags for this parameter, those tags replace any list of tags that are currently associated with this stack set. This means:</p> <ul> <li> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags.</p> </li> <li> <p>If you specify <i>any</i> tags using this parameter, you must specify <i>all</i> the tags that you want associated with this stack set, even tags you've specified before (for example, when creating the stack set or during a previous update of the stack set.). Any tags that you don't include in the updated list of tags are removed from the stack set, and therefore from the stacks and resources as well.</p> </li> <li> <p>If you specify an empty value, CloudFormation removes all currently associated tags.</p> </li> </ul> <p>If you specify new tags as part of an <code>UpdateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you omit tags that are currently associated with the stack set from the list of tags you specify, CloudFormation assumes that you want to remove those tags from the stack set, and checks to see if you have permission to untag resources. If you don't have the necessary permission(s), the entire <code>UpdateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not updated.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Operation Preferences",
			"name": "OperationPreferences",
			"description": "Preferences for how CloudFormation performs this stack set operation.",
			"default": "{\n  \"RegionOrder\": {},\n  \"FailureToleranceCount\": {},\n  \"FailureTolerancePercentage\": {},\n  \"MaxConcurrentCount\": {},\n  \"MaxConcurrentPercentage\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationPreferences",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Administration Role ARN",
			"name": "AdministrationRoleARN",
			"description": "<p>The Amazon Resource Name (ARN) of the IAM role to use to update this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href=\"http://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs.html\">Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specified a customized administrator role when you created the stack set, you must specify a customized administrator role, even if it is the same customized administrator role used with this stack set previously.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AdministrationRoleARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Execution Role Name",
			"name": "ExecutionRoleName",
			"description": "<p>The name of the IAM execution role to use to update the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p> <p>If you specify a customized execution role, CloudFormation uses that role to update the stack. If you do not specify a customized execution role, CloudFormation performs the update using the role previously associated with the stack set, so long as you have permissions to perform operations on the stack set.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExecutionRoleName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Deployment Targets",
			"name": "DeploymentTargets",
			"description": "<p>[Service-managed permissions] The Organizations accounts in which to update associated stack instances.</p> <p>To update all the stack instances associated with this stack set, do not specify <code>DeploymentTargets</code> or <code>Regions</code>.</p> <p>If the stack set update includes changes to the template (that is, if <code>TemplateBody</code> or <code>TemplateURL</code> is specified), or the <code>Parameters</code>, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update doesn't include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>",
			"default": "{\n  \"Accounts\": [\n    null\n  ],\n  \"AccountsUrl\": {},\n  \"OrganizationalUnitIds\": {},\n  \"AccountFilterType\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeploymentTargets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Permission Model",
			"name": "PermissionModel",
			"description": "<p>Describes how the IAM roles required for stack set operations are created. You cannot modify <code>PermissionModel</code> if there are stack instances associated with your stack set.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html\">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html\">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>",
			"default": "SERVICE_MANAGED",
			"type": "options",
			"options": [
				{
					"name": "SERVICE MANAGED",
					"value": "SERVICE_MANAGED"
				},
				{
					"name": "SELF MANAGED",
					"value": "SELF_MANAGED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "PermissionModel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Auto Deployment",
			"name": "AutoDeployment",
			"description": "<p>[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).</p> <p>If you specify <code>AutoDeployment</code>, don't specify <code>DeploymentTargets</code> or <code>Regions</code>.</p>",
			"default": "{\n  \"RetainStacksOnAccountRemoval\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AutoDeployment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Operation Id",
			"name": "OperationId",
			"description": "<p>The unique ID for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, CloudFormation generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Accounts",
			"name": "Accounts",
			"description": "<p>[Self-managed permissions] The accounts in which to update associated stack instances. If you specify accounts, you must also specify the Amazon Web Services Regions in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, don't specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Amazon Web Services Regions, while leaving all other stack instances with their existing stack instance status.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Accounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Regions",
			"name": "Regions",
			"description": "<p>The Amazon Web Services Regions in which to update associated stack instances. If you specify Regions, you must also specify accounts in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, do not specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Regions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Call As",
			"name": "CallAs",
			"description": "<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization's management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html\">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>",
			"default": "SELF",
			"type": "options",
			"options": [
				{
					"name": "SELF",
					"value": "SELF"
				},
				{
					"name": "DELEGATED ADMIN",
					"value": "DELEGATED_ADMIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "CallAs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Managed Execution",
			"name": "ManagedExecution",
			"description": "Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ManagedExecution",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateStackSet",
			"type": "options",
			"options": [
				{
					"name": "Update Stack Set",
					"value": "UpdateStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateStackSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateStackSet",
			"type": "options",
			"options": [
				{
					"name": "Update Stack Set",
					"value": "UpdateStackSet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateStackSet<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Stack Set"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateTerminationProtection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Enable Termination Protection",
			"name": "EnableTerminationProtection",
			"required": true,
			"description": "Whether to enable termination protection on the specified stack.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnableTerminationProtection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Stack Name",
			"name": "StackName",
			"required": true,
			"description": "The name or unique ID of the stack for which you want to set termination protection.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateTerminationProtection",
			"type": "options",
			"options": [
				{
					"name": "Update Termination Protection",
					"value": "UpdateTerminationProtection"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateTerminationProtection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateTerminationProtection",
			"type": "options",
			"options": [
				{
					"name": "Update Termination Protection",
					"value": "UpdateTerminationProtection"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateTerminationProtection<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Termination Protection"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ValidateTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "TemplateBody",
			"description": "<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "TemplateURL",
			"description": "<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html\">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateURL",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ValidateTemplate",
			"type": "options",
			"options": [
				{
					"name": "Validate Template",
					"value": "ValidateTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ValidateTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ValidateTemplate",
			"type": "options",
			"options": [
				{
					"name": "Validate Template",
					"value": "ValidateTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-05-15",
			"type": "options",
			"options": [
				{
					"name": "2010 05 15",
					"value": "2010-05-15"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ValidateTemplate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Template"
					]
				}
			}
		},
];
